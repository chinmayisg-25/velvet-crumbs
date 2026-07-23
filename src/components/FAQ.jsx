import { useState } from "react";
import "../styles/FAQ.css";

const faqs = [
  {
    question: "Do you make custom cakes?",
    answer:
      "Yes! We create fully customized cakes for birthdays, weddings, anniversaries, baby showers, and every special occasion.",
  },
  {
    question: "How many days in advance should I order?",
    answer:
      "We recommend placing your order at least 2–3 days in advance. For wedding or large celebration cakes, 7 days is ideal.",
  },
  {
    question: "Do you provide home delivery?",
    answer:
      "Absolutely! We offer doorstep delivery across Shivamogga and nearby areas.",
  },
  {
    question: "Can I choose my own flavour and design?",
    answer:
      "Of course! You can customize the flavour, size, frosting, colours, and overall design of your cake.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq" data-aos="fade-up">
      <div className="faq-header">
        <span>HELP CENTER</span>
        <h2>Frequently Asked Questions</h2>
        <p>
          Everything you need to know before placing your order.
        </p>
      </div>

      <div className="faq-container">
        {faqs.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${
              activeIndex === index ? "active" : ""
            }`}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              {item.question}
              <span>{activeIndex === index ? "−" : "+"}</span>
            </button>

            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;