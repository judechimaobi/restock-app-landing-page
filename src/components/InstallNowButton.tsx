"use client"
import React, { useState } from 'react';
import clsx from 'clsx';

import { ctaDetails } from '@/data/cta';

const InstallNowButton = ({ dark }: { dark?: boolean }) => {
  const [downloadClicked, setDownloadClicked] = useState(false);

  // const handleInstallClick = () => {
  //   if (typeof window !== 'undefined' && window.gtag) {
  //     window.gtag('event', 'app_install', {
  //       event_category: 'button',
  //     });
  //   }
  //   setDownloadClicked(true);
  // };

  const handleInstallClick = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'button_click', {
        event_category: 'engagement',
        event_label: 'Install Button',
        click_type: 'app_install' // This is the key parameter
      });
    }
    setDownloadClicked(true);
  };

  return (
    <div className="flex flex-col items-center">
      <a href={ctaDetails.googlePlayUrl}>
        <button
          type="button"
          onClick={handleInstallClick}
          className={clsx(
            "flex items-center justify-center min-w-[205px] mt-3 px-6 h-14 rounded-full w-full sm:w-fit",
            {
              "text-white bg-foreground": dark,
              "text-foreground bg-white": !dark,
            }
          )}
        >
          <div className="mr-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/71/Android_Logo_2014_-_2019.svg"
              alt="Android Icon"
              width="30"
              height="30"
            />
          </div>
          <div>
            <div className="text-xs">Download for Android</div>
            <div className="-mt-1 font-sans text-xl font-semibold">
              Install Now
            </div>
          </div>
        </button>
      </a>

      {downloadClicked && (
        <div className="text-sm text-muted-foreground mt-3 text-center max-w-sm">
          Your download is starting.
          {" "}
          <a
            href={ctaDetails.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-primary"
          >
            Click here
          </a>{" "}
          if it doesn’t start automatically.
        </div>
      )}
    </div>
  );
};

export default InstallNowButton;
