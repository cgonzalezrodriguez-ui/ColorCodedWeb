export default function FeedbackCard() {
  return (
    <div className="stk p-6 text-center sm:p-8">
      <h2 className="text-2xl font-black">Have feedback?</h2>
      <p className="mx-auto mt-3 max-w-2xl font-semibold text-[#454757]">
        Please let us know if you have suggestions, ideas, or other feedback.
      </p>
      <a href="mailto:support@color-coded.app" className="stk-btn mt-6 text-sm">Send us a message</a>
      <p className="mt-3 text-sm font-bold text-[#454757]">support@color-coded.app</p>
    </div>
  );
}
