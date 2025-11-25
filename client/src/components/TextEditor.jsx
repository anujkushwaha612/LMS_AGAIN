import { useRef, useEffect } from "react";

export default function AutoGrowingTextarea({ input, setInput }) {
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    setInput({ ...input, description: e.target.value });
  };

  const handleInput = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto"; // reset height
      textarea.style.height = `${textarea.scrollHeight}px`; // adjust to content
    }
  };

  // Auto-expand when description changes (e.g. when fetched data sets it)
  useEffect(() => {
    handleInput();
  }, [input.description]);

  return (
    <div className="flex flex-col gap-1">
      <textarea
        ref={textareaRef}
        name="description"
        value={input.description} 
        onChange={handleChange}
        onInput={handleInput}
        placeholder="Enter course description"
        className="border rounded px-3 py-2 resize-none min-h-[100px] focus:outline-none focus:ring-2 focus:ring-primary grow"
        style={{ width: "100%", minHeight: "100px", overflow: "hidden" }}
      />
    </div>
  );
}
