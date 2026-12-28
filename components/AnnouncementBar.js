"use client";

import { useEffect, useState } from "react";

const ANNOUNCEMENT_DISMISS_KEY = "foresight-announcement-dismissed-v2";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (localStorage.getItem(ANNOUNCEMENT_DISMISS_KEY) === "true") {
        setVisible(false);
      }
    } catch {
      /* ignore */
    }
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      localStorage.setItem(ANNOUNCEMENT_DISMISS_KEY, "true");
    } catch {
      /* ignore */
    }
  }

  if (!visible) return null;

  return (
    <div className="announcement-bar" id="announcementBar">
      <div className="wrap announcement-inner">
        <span>
          Curious about FOREsight? Come and have a look!
        </span>
        <a
          className="announcement-link"
          href="https://app.foresightgr.com.au/"
          target="_blank"
          rel="noopener"
        >
          Take a look
        </a>
        <button
          className="announcement-close"
          id="announcementClose"
          aria-label="Dismiss"
          onClick={dismiss}
          type="button"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
