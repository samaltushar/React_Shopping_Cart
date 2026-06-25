import { Link } from "react-router-dom";

export const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-950 px-4">
  <div className="[perspective:1000px]">
    <img
      className="max-w-full h-auto max-h-[500px] mb-6 rounded-lg [animation:flip_3s_ease-in-out_infinite]"
      src="https://static.vecteezy.com/system/resources/thumbnails/008/568/878/small/website-page-not-found-error-404-oops-worried-robot-character-peeking-out-of-outer-space-site-crash-on-technical-work-web-design-template-with-chatbot-mascot-cartoon-online-bot-assistance-failure-vector.jpg"
      alt="Page Not Found"
    />
  </div>

  <h1 className="text-4xl font-bold text-white mb-3">
    404 Page Not Found
  </h1>

  <p className="text-gray-400 mb-6">
    The page you're looking for doesn't exist.
  </p>

  <Link
    to="/"
    className="px-6 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition"
  >
    Go to Home
  </Link>
</div>
  );
};