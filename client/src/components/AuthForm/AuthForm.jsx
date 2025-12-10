import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/features/authorization';
import { Navigate } from 'react-router';
import { useFormik } from "formik";

import './AuthForm.scss';

export default function AuthForm() {
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      login: '',
      password: '',
    },
    validate: (values) => {
      const errors = {};
      const errorText = 'Enter admin here!';

      if (!values.login || values.login !== 'admin') {
        errors.login = errorText;
      }

      if (!values.password || values.password !== 'admin') {
        errors.password = errorText;
      }

      return errors;
    },
    onSubmit: (values) => {
      dispatch(login());
    }
  });

  const isAuthorized = useSelector(state => state.authorization.isLoggedIn);

  if (isAuthorized) {
    return(
      <Navigate to="/" />
    )
  }

  return (
    <div className="auth-form-holder">
      <h2>
        AuthForm
        <div className="hint">
          <span className="hint-item">
            Login: <b>admin</b>
          </span>
          <span className="hint-item">
            Password: <b>admin</b>
          </span>
        </div>
      </h2>
      <form className="auth-form" onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <input
            id="login"
            value={formik.values.login}
            onChange={formik.handleChange}
            type="text"
            placeholder="Enter Login"
            className={formik.errors.login && formik.touched.login ? 'input-error' : ''}
          />
          {formik.errors.login && formik.touched.login && <div className="error">{formik.errors.login}</div>}
        </div>
        <div className="form-group">
          <input
            id="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            type="text"
            placeholder="Enter Password"
            className={formik.errors.password && formik.touched.password ? 'input-error' : ''}
          />
          {formik.errors.password && formik.touched.password && <div className="error">{formik.errors.password}</div>}
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
