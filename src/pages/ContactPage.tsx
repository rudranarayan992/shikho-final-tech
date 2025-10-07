import { useEffect } from 'react';

export default function ContactPage() {
  useEffect(() => {
    window.location.href = 'https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pattern-dots flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
        <p className="text-xl text-gray-600">Redirecting to contact page...</p>
        <p className="text-sm text-gray-500 mt-2">
          If you are not redirected automatically,
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSdpscR8KaWxuFZ2-zy1hkp9_s4KUcfWxKvr3SlkUDu-1aQSzg/viewform?usp=header" className="text-blue-600 hover:underline ml-1">
            click here
          </a>
        </p>
      </div>
    </div>
  );
}
