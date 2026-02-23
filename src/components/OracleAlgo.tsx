import * as React from 'react';
import { ViewContext } from "../constants/context.ts";
import { slideUp } from "../constants/framer.config.ts";
import { motion } from "framer-motion";
import { Variants } from "framer-motion";
import { Dispatch, SetStateAction, FC, useContext } from "react";

function OracleAlgo() {
    const { showView } = useContext(ViewContext);
    return (
        <motion.div {...slideUp(showView)}
        >
        <div className="pt-24 max-md:pt-4 justify-center flex pb-5">
            <div className="gap-5 max-w-[1200px] flex max-md:flex-col max-md:gap-0">
                <div className="flex relative flex-col  max-w-[800px] justify-center max-md:items-center max-md:h-auto max-md:mt-20">
                    <div className='w-full h-[364px] absolute opacity-[0.04] top-[70px]' style={{ background: "rgba(255, 205, 175, 0.99)", filter: "blur(67.1500015258789px)" }} />
                    <img className='w-3/5' srcSet="images/oracleAlgo.png" />
                    <div className="text-rose-100 text-xl max-md:text-center font-semibold mt-16 max-md:max-w-[90%]">
                        Find confluence in every trade with our indicators designed for any
                        market. Works on any device featuring historical and real-time data.
                    </div>
                    <a href="/OraclePricing" className="butt text-neutral-800 max-w-[320px] cursor-pointer text-center text-lg font-extrabold bg-stone-50 justify-center mt-20 px-12 py-3 rounded-[30px]">
                        Unlock OracleAlgo
                    </a>
                </div>
                <div className="relative shadow-sm flex grow flex-col max-[1100px]:items-start max-h-[700px] items-end max-md:items-center w-full max-[1100px]:mt-16 max-md:h-auto">
                    <div style={{ background: "linear-gradient(180deg, rgba(217, 217, 217, 0.05) 0%, rgba(217, 217, 217, 0.03) 100%)" }} className='flex justify-center w-[70%] min-w-[260px] h-full max-[1100px]:w-1/2 rounded-[35px] px-24 py-8'>
                        <div style={{ background: "rgba(255, 205, 175, 0.99)", filter: "blur(67.1500015258789px)" }} className='absolute w-full bottom-[15px] rounded=[595px] opacity-[0.05]' />
                        <img className='h-full min-w-[160px] aspect-[0.48] object-contain object-center' srcSet="images/ph.png" />
                    </div>
                </div>
            </div>
        </div>
        </motion.div>
    );
}

export default OracleAlgo;