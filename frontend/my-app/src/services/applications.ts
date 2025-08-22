import api from './api';

export const createApplication = (payload: { vehicle: string; engineNumber: string; chasisNumber: string }) =>
	api.post('/applications/create', payload);

export const getMyApplications = () => api.get('/applications/my-application');
export const getApplicationById = (id: string) => api.get(`/applications/${id}`);
export const updateApplication = (id: string, payload: Partial<{ vehicle: string; engineNumber: string; chasisNumber: string }>) =>
	api.put(`/applications/update/${id}`, payload);

export const uploadPan = (id: string, file: File) => {
	const fd = new FormData(); fd.append('file', file);
	return api.post(`/applications/upload-pan/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
}

export const uploadRc = (id: string, file: File) => {
	const fd = new FormData(); fd.append('file', file);
	return api.post(`/applications/upload-rc/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
}

export const uploadVehicleFront = (id: string, file: File) => {
	const fd = new FormData(); fd.append('file', file);
	return api.post(`/applications/upload-vehicle-front/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
}

export const uploadVehicleSide = (id: string, file: File) => {
	const fd = new FormData(); fd.append('file', file);
	return api.post(`/applications/upload-vehicle-side/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
}


