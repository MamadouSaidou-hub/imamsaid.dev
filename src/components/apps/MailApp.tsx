"use client";

import { useState, FormEvent } from "react";
import {
  SendIcon,
  CheckCircleIcon,
  PencilSquareIcon,
  TrashIcon,
  ReplyIcon,
} from "@/components/icons/UIIcons";

export default function MailApp() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // mailto fallback — no backend needed
    const mailto = `mailto:contact@afriai.solutions?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.open(mailto, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="mail-container">
      <div className="mail-toolbar">
        <div className="mail-toolbar-btn active">
          <PencilSquareIcon size={14} />
          <span>Nouveau</span>
        </div>
        <div className="mail-toolbar-btn">
          <ReplyIcon size={14} />
          <span>Répondre</span>
        </div>
        <div className="mail-toolbar-btn">
          <TrashIcon size={14} />
          <span>Corbeille</span>
        </div>
      </div>

      {sent ? (
        <div className="mail-sent">
          <CheckCircleIcon size={48} className="text-[#30d158]" />
          <h3>Message envoyé !</h3>
          <p>Merci, je vous répondrai rapidement.</p>
        </div>
      ) : (
        <form className="mail-form" onSubmit={handleSubmit}>
          <div className="mail-field">
            <label>À :</label>
            <span className="mail-to">contact@afriai.solutions</span>
          </div>
          <div className="mail-field">
            <label>De :</label>
            <input
              type="text"
              placeholder="Votre nom"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="mail-field">
            <label>Email :</label>
            <input
              type="email"
              placeholder="votre@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="mail-field">
            <label>Sujet :</label>
            <input
              type="text"
              placeholder="Sujet du message"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            />
          </div>
          <div className="mail-body">
            <textarea
              placeholder="Votre message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              rows={8}
            />
          </div>
          <div className="mail-actions">
            <button type="submit" className="mail-send-btn">
              <SendIcon size={14} />
              Envoyer
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
