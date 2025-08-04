import React from 'react'
import clsx from 'clsx'

import { ctaDetails } from '@/data/cta'

const InstallNowButton = ({ dark }: { dark?: boolean }) => {
    return (
        <a href={ctaDetails.googlePlayUrl}>
            <button
                type="button"
                className={clsx("flex items-center justify-center min-w-[205px] mt-3 px-6 h-14 rounded-full w-full sm:w-fit", { "text-white bg-foreground": dark, "text-foreground bg-white": !dark })}
            >
                <div className="mr-3">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/7/71/Android_Logo_2014_-_2019.svg"
                        alt="Android Icon"
                        width="30"
                        height="30"
                    />
                    {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="30" height="30" fill="currentColor">
                        <path d="M256 0C114.836 0 0 114.836 0 256s114.836 256 256 256 256-114.836 256-256S397.164 0 256 0zM130.67 416c-9.6 0-17.33-7.73-17.33-17.33V256c0-9.6 7.73-17.33 17.33-17.33s17.33 7.73 17.33 17.33v142.34c0 9.6-7.73 17.33-17.33 17.33zm250.66 0c-9.6 0-17.33-7.73-17.33-17.33V256c0-9.6 7.73-17.33 17.33-17.33s17.33 7.73 17.33 17.33v142.34c0 9.6-7.73 17.33-17.33 17.33zM352 416h-32V320H192v96h-32V192h192v224zm-126.27-282.23l-24.75-41.44c-2.42-4.05-1.06-9.33 3-11.75s9.33-1.06 11.75 3l24.88 41.66c10.63-3.02 21.83-4.53 33.39-4.53s22.76 1.51 33.39 4.53l24.88-41.66c2.42-4.05 7.7-5.41 11.75-3s5.41 7.7 3 11.75l-24.75 41.44C369.49 144.78 384 170.34 384 200H128c0-29.66 14.51-55.22 37.73-66.23zM192 208c8.84 0 16 7.16 16 16s-7.16 16-16 16-16-7.16-16-16 7.16-16 16-16zm128 0c8.84 0 16 7.16 16 16s-7.16 16-16 16-16-7.16-16-16 7.16-16 16-16z"/>
                    </svg> */}
                    <img src= "" />
                </div>
                <div>
                    <div className="text-xs">
                        Download for android
                    </div>
                    <div className="-mt-1 font-sans text-xl font-semibold">
                        Install Now
                    </div>
                </div>
            </button>
        </a>
    )
}

export default InstallNowButton