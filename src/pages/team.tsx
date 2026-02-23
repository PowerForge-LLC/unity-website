import * as React from "react";
import Nav from "../components/Navbar.tsx"
import Footer from "../components/Footer.tsx"
import "./affiliate.css"
import { ViewContext } from "../constants/context.ts";
import { slideUp, imageLoadAnimation } from "../constants/framer.config.ts";
import { motion } from "framer-motion";
import { Variants } from "framer-motion";
import { Dispatch, SetStateAction, FC, useContext } from "react";

import FrequentlyAskedQuestions from "../components/FrequentlyAskedQuestions.tsx";

function Team() {
    const { showView } = useContext(ViewContext);
    return (
        <div className=" from-transparent via-transparent to-gray-700 w-full h-full pb-[5rem]">
            <div className="ahh">
                <Nav />
            </div>

            <div className="flex flex-col items-center justify-center mb-20">
                <div className="head text-[5rem] mt-[10rem]">
                    Meet the Team
                </div>
                <div className="element gap-7 justify-center flex max-[1300px]:flex-wrap max-md:items-stretch max-md:gap-4 ">

                    <div className="cc flex t1 flex-col items-center justify-end gap-3">
                        <div className="flex flex-col gap-3 w-full px-20 duck">
                            <div className="name">Caleb</div>
                            <div className="position">Founder</div>

                            <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                                Twitter
                            </a>
                        </div>
                    </div>

                    <div className="cc neil tx flex flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">otw2</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc neil t2 flex flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Neilarora</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>


                </div>

                <div className="element gap-7 justify-end flex max-[1300px]:flex-wrap max-md:items-stretch max-md:gap-4 ">


                    <div className="cc neil t3 flex flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Arshmeister</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc sherlock t4 flex flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Sherlock</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc otw flex t5 flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">1oo1</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>

                </div>
                <div className="element gap-7 justify-end flex max-[1300px]:flex-wrap max-md:items-stretch max-md:gap-4 ">


                    <div className="cc flex  arsh t6 flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Wilsauce</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc flex xi t7 flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Pika Spot</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc flex t8 weather flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Decimal</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>

                </div>
                <div className="element gap-7 justify-end flex max-[1300px]:flex-wrap max-md:items-stretch max-md:gap-4 ">


                    <div className="cc flex t9 arsh flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">XT</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc flex xi t10 flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Ironhan</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc flex t11 weather flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">JoelHman</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>

                </div>
                <div className="element gap-7 justify-end flex max-[1300px]:flex-wrap max-md:items-stretch max-md:gap-4 ">


                    <div className="cc flex t12 arsh flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">WWK</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>
                    <div className="cc flex xi t13 flex-col items-center justify-end gap-3">
                    <div className="flex flex-col gap-3 w-full px-20 duck">
                        <div className="name">Weatherman</div>
                        <div className="position">Crypto Caller</div>

                        <a href="https://discord.gg/unityacademyinc" className="butt butt3 text-white max-md:mx-auto cursor-pointer text-center text-sm mt-2 font-bold bg-transparent justify-end items-stretch px-10 mb-2 max-md:mt-0 py-2 rounded-[30px]  max-md:px-10">
                            Twitter
                        </a>
                        </div>
                    </div>


                </div>
            </div>
            <Footer />
        </div>

    );
}

export default Team;