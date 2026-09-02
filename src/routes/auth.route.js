import authController from "../controller/auth.controller.js";

const Auth = (app) => {
    app.post('/api/auth/register', authController.register);
    app.post('/api/auth/login', authController.login);
    app.post('/api/auth/recover-password', authController.recoverPassword);
}

export default Auth;
