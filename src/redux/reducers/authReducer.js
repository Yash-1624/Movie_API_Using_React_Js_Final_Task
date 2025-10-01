const initialState = { user: null };


export default function authReducer(state = initialState, action) {
    switch (action.type) {
        case 'AUTH_LOGIN':
            return { ...state, user: action.payload };
        case 'AUTH_LOGOUT':
            return { ...state, user: null };
        default:
            return state;
    }
}