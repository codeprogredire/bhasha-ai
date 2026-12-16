import {useState} from "react";
import axios from "axios";

function Form(){

    const [text, setText] = useState("");
    const [result,setResult] = useState(null)

    async function handleSubmit(e){
        e.preventDefault();
        try {
            const response = await axios.post("https://bhasha-ai-ttvf.onrender.com/", { text});
            console.log(response.data);
            setResult(response.data.translated_text)
        } catch (error) {
            console.error(error);
        }
    }

    return (
    <div className="min-h-[calc(100vh-4rem)] flex justify-center items-center px-4">

        <div className="w-[320px] max-w-full flex flex-col gap-6">

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="flex gap-2 w-full">

                <input
                    className="border-2 border-gray-300 rounded-md p-2 flex-1 min-w-0"
                    type="text"
                    placeholder="Enter your text in English"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <button
                    type="submit"
                    className="hover:cursor-pointer transition-all duration-300 hover:bg-blue-600 bg-blue-500 text-white rounded-md p-2"
                >
                    Translate
                </button>

            </form>

            {/* Result */}
            {result && (
                <div className="w-full box-border p-4 border-2 border-gray-300 rounded-md">
                    <h2 className="text-lg font-semibold mb-2">
                        Translated Text:
                    </h2>
                    <p className="wrap-break-word whitespace-normal">{result}</p>
                </div>
            )}

        </div>
    </div>
);
}

export default Form;