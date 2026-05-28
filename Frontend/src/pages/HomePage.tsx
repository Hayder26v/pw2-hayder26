import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative flex flex-col items-center justify-center min-h-[80vh] text-center px-6 py-20">
        <div className="animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-primary-100 text-primary-700 text-sm font-bold mb-6 tracking-wide uppercase">
            Digital Wellbeing
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-secondary-900 mb-6 leading-tight tracking-tighter">
            Toma el control <br />
            <span className="text-primary-600"> Registra tu tiempo </span>
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mb-12 leading-relaxed mx-auto">
            Gestiona tu bienestar controlando el tiempo que dedicas a distintas aplicaciones. 
            Obtén información visual sobre tus patrones de uso diarios.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/users" className="btn-primary w-full sm:w-auto">
              Manage Users
            </Link>
            <Link to="/usage" className="btn-secondary w-full sm:w-auto">
              Log Usage
            </Link>
            <Link to="/dashboard" className="group flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors ml-4">
              View Dashboard 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-20 w-full max-w-5xl animate-fade-in animation-delay-500">
          <div className="glass-card p-1 aspect-[16/9] overflow-hidden">
            <div className="w-full h-full bg-secondary-50 rounded-[calc(1rem-4px)] flex items-center justify-center text-secondary-300 font-medium">
              Interactive Dashboard Preview
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
