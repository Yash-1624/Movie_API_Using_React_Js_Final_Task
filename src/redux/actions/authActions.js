// Simple localStorage-backed auth (no server) for exam/demo purposes


export const signup = ({ email, password }) => async (dispatch) => {
    // user list is stored in localStorage (very simple)
    const users = JSON.parse(localStorage.getItem('movie_app_users_v1') || '[]');
    const exists = users.find(u => u.email === email);
    if (exists) throw new Error('User already exists');
    users.push({ email, password });
    localStorage.setItem('movie_app_users_v1', JSON.stringify(users));
    // auto-login after signup
    dispatch({ type: 'AUTH_LOGIN', payload: { email } });
};


export const login = ({ email, password }) => async (dispatch) => {
    const users = JSON.parse(localStorage.getItem('movie_app_users_v1') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid credentials');
    dispatch({ type: 'AUTH_LOGIN', payload: { email } });
};


export const logout = () => (dispatch) => {
    dispatch({ type: 'AUTH_LOGOUT' });
};