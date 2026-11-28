import axios from 'axios';

// Empty string means same-origin "/api" (correct when client + api share
// one Vercel project). Set VITE_API_URL only for a split deployment.
const baseURL = import.meta.env.VITE_API_URL || '';

export const api = axios.create({ baseURL });

const UPLOAD_CONCURRENCY = 3;

export async function fetchProjects() {
  const { data } = await api.get('/api/projects');
  return data.projects;
}

async function getUploadSignature(resourceType) {
  const { data } = await api.post('/api/uploads/sign', { resourceType });
  return data;
}

// Upload one file straight from the browser to Cloudinary (never through our
// API — Vercel functions reject bodies over ~4.5 MB).
async function uploadToCloudinary(file, sig, onBytes) {
  const body = new FormData();
  body.append('file', file);
  body.append('api_key', sig.apiKey);
  Object.entries(sig.params).forEach(([key, value]) => body.append(key, value));

  try {
    const { data } = await axios.post(sig.uploadUrl, body, {
      onUploadProgress: (evt) => onBytes(evt.loaded),
    });
    return {
      publicId: data.public_id,
      version: data.version,
      signature: data.signature,
      resourceType: data.resource_type,
      format: data.format,
      width: data.width,
      height: data.height,
    };
  } catch (err) {
    const reason = err?.response?.data?.error?.message || 'network error';
    const wrapped = new Error(`Could not upload "${file.name}": ${reason}`);
    wrapped.userMessage = wrapped.message;
    throw wrapped;
  }
}

// Run `worker` over `items` with at most `limit` in flight, preserving order.
async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  const run = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await worker(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

/**
 * Uploads `files` to Cloudinary, then saves the job record via our API.
 * `onProgress(percent)` reports combined progress across all files.
 */
export async function submitProject(fields, files, onProgress) {
  const totalBytes = files.reduce((sum, f) => sum + f.size, 0) || 1;
  const loaded = files.map(() => 0);
  const report = () => {
    const done = loaded.reduce((a, b) => a + b, 0);
    onProgress?.(Math.min(99, Math.round((done / totalBytes) * 100)));
  };

  // One signature per resource type is enough for the whole batch.
  const signatures = {};
  const signatureFor = (type) => (signatures[type] ||= getUploadSignature(type));

  const media = await mapLimit(files, UPLOAD_CONCURRENCY, async (file, i) => {
    const type = file.type.startsWith('video/') ? 'video' : 'image';
    const sig = await signatureFor(type);
    const result = await uploadToCloudinary(file, sig, (bytes) => {
      loaded[i] = Math.min(bytes, file.size);
      report();
    });
    loaded[i] = file.size;
    report();
    return result;
  });

  const { data } = await api.post('/api/projects', { ...fields, media });
  onProgress?.(100);
  return data.project;
}
