"use client";

import React, { useState } from 'react';
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, ThumbsUp, ThumbsDown } from "lucide-react";
import { toast } from "sonner"

const FeedbackForm: React.FC = () => {
  const [feedback, setFeedback] = useState('');
  const [sentiment, setSentiment] = useState<'positive' | 'negative' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!feedback.trim()) {
      toast("Please add some feedback", {
        description: "We'd love to hear your thoughts!",
      });
      return;
    }

    try {
      const response = await fetch("/api/send-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ feedback, sentiment }),
      });

      const data = await response.json();

      if (response.ok) {
        toast("Thank you for your feedback!", {
          description: "We appreciate your input and will consider it for future updates.",
        });

        setFeedback("");
        setSentiment(null);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      toast("Error sending feedback", {
        description: `Please try again later. error:${error}`,
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 animate-fade-up" style={{ animationDelay: '500ms' }}>
      <div className="japanese-card max-w-2xl mx-auto p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircle className="h-5 w-5 text-sakura-500" />
          <h2 className="text-xl font-medium">Tell us what you think</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="feedback" className="mb-2 block">What should we add or improve next?</Label>
            <Textarea
              id="feedback"
              placeholder="Share your suggestions, feature requests, or any other feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">How do you feel about the current features?</p>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setSentiment('positive')}
                className={`cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${sentiment === 'positive'
                  ? 'bg-matcha-100 text-matcha-700'
                  : 'hover:bg-muted'
                  }`}
              >
                <ThumbsUp className="h-4 w-4" />
                <span>Love it</span>
              </button>

              <button
                type="button"
                onClick={() => setSentiment('negative')}
                className={`cursor-pointer flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${sentiment === 'negative'
                  ? 'bg-sakura-100 text-sakura-700'
                  : 'hover:bg-muted'
                  }`}
              >
                <ThumbsDown className="h-4 w-4" />
                <span>Needs work</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-sakura-500 hover:bg-sakura-600 text-white rounded-md transition-colors cursor-pointer"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;