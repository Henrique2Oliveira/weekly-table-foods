import Container from "@/components/containerProps/Container";

export default function PrivacyPolicy() {
  return (
    <div className="flex justify-center flex-col min-h-screen py-12" translate='yes'>
      <Container>
        <div className="max-w-3xl mx-auto text-gray-800 dark:text-gray-300">
          <h1 className="text-4xl font-bold text-center text-sakura-600 mb-6">Privacy Policy</h1>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-8">
            Last updated: March 2025
          </p>

          <section className="space-y-6">
            <p>
              Welcome to <strong>Weekly Table Foods</strong>. Your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information.
            </p>

            <h2 className="text-2xl font-semibold mt-6">1. Information We Collect</h2>
            <p>
              We may collect personal information such as your name, email address, and order details when you interact with our website.
            </p>

            <h2 className="text-2xl font-semibold mt-6">2. How We Use Your Information</h2>
            <p>
              Your data helps us improve our services, process your orders, and provide personalized meal plans.
            </p>

            <h2 className="text-2xl font-semibold mt-6">3. Cookies & Tracking</h2>
            <p>
              We use cookies to enhance your browsing experience. You can manage cookie preferences in your browser settings.
            </p>

            <h2 className="text-2xl font-semibold mt-6">4. Data Protection</h2>
            <p>
              We take reasonable security measures to protect your data, but we recommend keeping your login credentials secure.
            </p>

            <h2 className="text-2xl font-semibold mt-6">5. Contact Us</h2>
            <p>
              If you have any questions, please contact us at 
              <a href="mailto:support@weeklytable.com" className="text-sakura-600 hover:underline"> support@weeklytable.com</a>.
            </p>
          </section>

          <p className="text-center text-sm text-gray-500 mt-10">
            © {new Date().getFullYear()} Weekly Table Foods. All rights reserved.
          </p>
        </div>
      </Container>
    </div>
  );
}
