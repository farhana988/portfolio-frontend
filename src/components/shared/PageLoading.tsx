interface LoadingMessageProps {
  message: string;
}

const PageLoading = ({ message }: LoadingMessageProps) => {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen 
     text-center px-6"
    >
      <h2
        className="text-xl md:text-2xl font-serif font-medium text-black
       opacity-90 animate-fade-in delay-100"
      >
        {message}
      </h2>

      {/* Bouncing Dots */}
      <div className="mt-4 flex gap-2">
        <span
          className="w-2.5 h-2.5 bg-[#f08055] rounded-full animate-bounce-dot"
          style={{ animationDelay: "0s" }}
        />
        <span
          className="w-2.5 h-2.5 bg-[#f08055] rounded-full animate-bounce-dot"
          style={{ animationDelay: "0.2s" }}
        />
        <span
          className="w-2.5 h-2.5 bg-[#f08055] rounded-full animate-bounce-dot"
          style={{ animationDelay: "0.4s" }}
        />
      </div>
    </div>
  );
};

export default PageLoading;
