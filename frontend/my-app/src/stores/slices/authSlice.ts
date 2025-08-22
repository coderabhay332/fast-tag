import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import api from '../../services/api';

interface AuthState {
	accessToken: string | null;
	user: { id: string; email: string; role: 'USER' | 'ADMIN' } | null;
	loading: boolean;
	error: string | null;
}

const initialState: AuthState = (() => {
	try {
		const stored = localStorage.getItem('auth');
		if (stored) return { ...JSON.parse(stored), loading: false, error: null } as AuthState;
	} catch {}
	return { accessToken: null, user: null, loading: false, error: null };
})();

export const loginThunk = createAsyncThunk(
	'auth/login',
	async (payload: { email: string; password: string }, { rejectWithValue }) => {
		try {
			const res = await api.post('/users/login', payload);
			// Assuming backend sets response structure: { data: { accessToken, refreshToken, user } }
			return res.data?.data ?? res.data;
		} catch (err: any) {
			return rejectWithValue(err?.message || 'Login failed');
		}
	}
);

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
	localStorage.removeItem('auth');
});

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setAuth(state, action: PayloadAction<{ accessToken: string; user: AuthState['user'] }>) {
			state.accessToken = action.payload.accessToken;
			state.user = action.payload.user;
			localStorage.setItem('auth', JSON.stringify({ accessToken: state.accessToken, user: state.user }));
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(loginThunk.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(loginThunk.fulfilled, (state, action: PayloadAction<any>) => {
				state.loading = false;
				const accessToken = action.payload?.accessToken || action.payload?.token;
				const user = action.payload?.user || null;
				state.accessToken = accessToken;
				state.user = user;
				localStorage.setItem('auth', JSON.stringify({ accessToken, user }));
			})
			.addCase(loginThunk.rejected, (state, action: any) => {
				state.loading = false;
				state.error = action.payload || 'Login failed';
			})
			.addCase(logoutThunk.fulfilled, (state) => {
				state.accessToken = null;
				state.user = null;
				state.loading = false;
				state.error = null;
			});
	},
});

export const { setAuth } = authSlice.actions;
export default authSlice.reducer;


