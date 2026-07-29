import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Mail, Reply, CheckCircle, Clock, Send, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ManageMessages = () => {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get('http://localhost:5000/api/messages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(res.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleReply = async (e) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const token = localStorage.getItem('adminToken');
      await axios.post(
        `http://localhost:5000/api/messages/${selectedMessage._id}/reply`,
        { replyMessage: replyText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReplyText('');
      setSelectedMessage(null);
      fetchMessages();
    } catch (error) {
      console.error('Error sending reply:', error);
      alert('Failed to send reply. Please check your email configuration.');
    } finally {
      setIsSending(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await axios.delete(`http://localhost:5000/api/messages/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (selectedMessage?._id === id) setSelectedMessage(null);
        fetchMessages();
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] md:h-full flex flex-col">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Messages</h1>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Messages List */}
        <div className={`w-full lg:w-1/3 flex flex-col gap-4 overflow-y-auto pr-2 ${selectedMessage ? 'hidden lg:flex' : 'flex'}`}>
          {messages.map(msg => (
            <div
              key={msg._id}
              onClick={() => setSelectedMessage(msg)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedMessage?._id === msg._id 
                  ? 'bg-highlight/5 border-highlight shadow-sm' 
                  : 'bg-white/50 dark:bg-slate-800 border-gray-200 dark:border-gray-700 hover:border-highlight/50'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate pr-2">{msg.name}</h3>
                {msg.status === 'replied' ? (
                  <span className="flex items-center gap-1 text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-md shrink-0">
                    <CheckCircle size={12} /> Replied
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-medium text-amber-500 bg-amber-500/10 px-2 py-1 rounded-md shrink-0">
                    <Clock size={12} /> Pending
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate mb-1">{msg.subject}</p>
              <p className="text-xs text-gray-500 truncate mb-3">{msg.message}</p>
              <div className="flex justify-between items-center text-xs text-gray-400">
                <span>{new Date(msg.createdAt).toLocaleDateString()}</span>
                <button 
                  onClick={(e) => handleDelete(msg._id, e)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <div className="text-center p-8 text-gray-500">
              No messages yet.
            </div>
          )}
        </div>

        {/* Message Details & Reply */}
        <div className={`w-full lg:w-2/3 flex-col min-h-0 ${selectedMessage ? 'flex' : 'hidden lg:flex'}`}>
          {selectedMessage ? (
            <div className="glass rounded-2xl flex flex-col h-full overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-slate-800/50">
                <button 
                  className="lg:hidden mb-4 text-sm font-medium text-highlight flex items-center gap-1"
                  onClick={() => setSelectedMessage(null)}
                >
                  &larr; Back to list
                </button>
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{selectedMessage.subject}</h2>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Mail size={16} />
                      <a href={`mailto:${selectedMessage.email}`} className="hover:text-highlight transition-colors">
                        {selectedMessage.name} &lt;{selectedMessage.email}&gt;
                      </a>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="p-6 flex-1 overflow-y-auto">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 mb-8 whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                  {selectedMessage.message}
                </div>

                {selectedMessage.status !== 'replied' ? (
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
                      <Reply size={18} /> Reply via Email
                    </h3>
                    <form onSubmit={handleReply}>
                      <textarea
                        required
                        rows="6"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply here..."
                        className="w-full p-4 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight resize-none mb-4"
                      ></textarea>
                      <button
                        type="submit"
                        disabled={isSending}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-highlight to-accent text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-70"
                      >
                        {isSending ? (
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        ) : (
                          <>
                            <Send size={18} />
                            Send Reply
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
                    <CheckCircle size={32} className="text-green-500 mx-auto mb-2" />
                    <h3 className="font-bold text-green-700 dark:text-green-400 mb-1">Replied</h3>
                    <p className="text-sm text-green-600 dark:text-green-500/80">You have already responded to this message.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="glass rounded-2xl flex-1 flex flex-col items-center justify-center text-gray-500 border border-gray-200 dark:border-gray-700 p-8 text-center">
              <Mail size={48} className="mb-4 text-gray-400 opacity-50" />
              <p>Select a message from the list to view details and reply.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageMessages;
