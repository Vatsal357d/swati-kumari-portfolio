import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = () => {
    if (!form.name || !form.email) return;

    setSent(true);
  };

  if (sent) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            fontSize: 56,
            marginBottom: 16,
          }}
        >
          ✨
        </div>

        <h3
          style={{
            color: "#fff",
            fontSize: 22,
            marginBottom: 12,
          }}
        >
          Request Received!
        </h3>

        <p
          style={{
            color: "rgba(255,255,255,.65)",
          }}
        >
          Thank you! Swati will get back to you shortly.
        </p>

        <button
          className="btn-gold"
          style={{ marginTop: 24 }}
          onClick={() => setSent(false)}
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }}
      >
        <input
          className="contact-input"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="contact-input"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <input
        className="contact-input"
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
      />

      <select
        className="contact-input"
        name="service"
        value={form.service}
        onChange={handleChange}
      >
        <option value="">Select a Service</option>

        <option value="public-speaking">
          Public Speaking Training
        </option>

        <option value="nlp">
          NLP Training
        </option>

        <option value="posh">
          POSH Training
        </option>

        <option value="career">
          Career Counselling
        </option>

        <option value="workshop">
          Corporate Workshop
        </option>
      </select>

      <textarea
        className="contact-input"
        name="message"
        rows={4}
        placeholder="Tell me about your requirements..."
        value={form.message}
        onChange={handleChange}
      />

      <button
        className="btn-gold"
        onClick={submit}
      >
        Request a Session →
      </button>
    </div>
  );
}