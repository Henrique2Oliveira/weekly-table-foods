import Container from "@/components/containerProps/Container";

export default function TermsOfService() {
  return (
    <div className="flex justify-center flex-col min-h-screen py-12" translate='yes'>
      <Container>
        <div className="max-w-3xl mx-auto text-gray-800 dark:text-gray-300">
          <h1 className="text-4xl font-bold text-center text-sakura-600 mb-6">Terms of Service</h1>

          <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-8">
            Last updated: March 2025
          </p>

          <section className="space-y-6">
            <p>
              Welcome to <strong>Weekly Table Foods</strong>. By accessing or using our website, you agree to the following terms and conditions.
            </p>

            <h2 className="text-2xl font-semibold mt-6">1. Acceptance of Terms</h2>
            <p>
              By using our website, you agree to be bound by these terms. If you do not agree, please do not use our services.
            </p>

            <h2 className="text-2xl font-semibold mt-6">2. Use of Our Services</h2>
            <p>
              You may use our website for personal, non-commercial purposes. Any misuse or unauthorized access is strictly prohibited.
            </p>

            <h2 className="text-2xl font-semibold mt-6">3. Accounts & Security</h2>
            <p>
              If you create an account, you are responsible for keeping your login credentials secure. We are not liable for unauthorized access due to user negligence.
            </p>

            {/* <h2 className="text-2xl font-semibold mt-6">4. Payment & Refund Policy</h2>
            <p>
              Payments are securely processed. Refunds are subject to our <a href="/refund-policy" className="text-sakura-600 hover:underline">Refund Policy</a>.
            </p> */}

            <h2 className="text-2xl font-semibold mt-6">4. Modifications to Terms</h2>
            <p>
              We reserve the right to update these terms at any time. Continued use of our services after changes means you accept the updated terms.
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