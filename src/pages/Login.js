import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LoginForm from '../components/LoginForm';

const Login = () => (
  <div>
    <Header />
    <main>
      <section className="login-form-section">
        <h2>Sign In</h2>
        <LoginForm />
      </section>
    </main>
    <Footer />
  </div>
);

export default Login;