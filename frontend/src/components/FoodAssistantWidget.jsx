import { useState } from 'react';
import { Bot, Plus, RotateCcw, Send, X } from 'lucide-react';
import { api } from '../services/api';

const QUICK_PROMPTS = [
  'Gợi ý combo dưới 80.000đ',
  'Món nào không cay?',
  'Có món chay không?',
  'Đồ uống giải nhiệt',
];

function FoodAssistantWidget({ onAddToCart }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Xin chào! Bạn muốn ăn món gì, ngân sách khoảng bao nhiêu hay có kiêng gia vị/dị ứng gì không?',
      recommendations: [],
    },
  ]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const { data } = await api.post('/customer/assistant/recommendations', {
        message: trimmed,
        history: nextMessages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
      });

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.followUpQuestion ? `${data.reply}\n${data.followUpQuestion}` : data.reply,
          recommendations: data.recommendations || [],
        },
      ]);
    } catch (requestError) {
      const errorMsg = requestError.response?.data?.error || 'Trợ lý AI tạm thời bận. Bạn thử lại sau nhé.';
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: errorMsg, recommendations: [] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="flex h-[500px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="rounded-lg bg-indigo-600 p-1.5">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold">Trợ lý thực đơn AI</p>
                <p className="text-xs text-slate-300">Gợi ý món theo khẩu vị &amp; ngân sách</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([messages[0]])}
                title="Làm mới hội thoại"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Đóng khung chat"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-800 shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.recommendations?.map((item) => (
                  <div
                    key={item.ProductID}
                    className="mt-2 flex w-[85%] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">{item.ProductName}</p>
                      <p className="text-xs font-bold text-indigo-600">
                        {Number(item.Price).toLocaleString('vi-VN')}đ
                      </p>
                      <p className="line-clamp-2 text-xs text-slate-500">{item.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Giỏ
                    </button>
                  </div>
                ))}
              </div>
            ))}
            {loading && <p className="text-xs text-slate-500">Trợ lý đang tìm món phù hợp...</p>}
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="shrink-0 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2 border-t border-slate-200 bg-white p-2.5"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Hỏi món ăn, ngân sách, độ cay..."
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gửi tin nhắn"
              className="rounded-xl bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-700"
        >
          <Bot className="h-5 w-5" />
          Gợi ý món AI
        </button>
      )}
    </div>
  );
}

export default FoodAssistantWidget;