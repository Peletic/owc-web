import {IoLogoDiscord, IoLogoInstagram, IoLogoWhatsapp} from "react-icons/io5";
import NavbarPage from "@/components/NavbarPage";

export default function Footer() {
    return (
        <div className="flex flex-row bg-foreground w-full h-[16rem] mt-[64rem] p-4 justify-evenly text-background ">
            <div className="flex flex-row justify-between w-full p-[2rem]">
                <div className={"h-[10rem] flex flex-col gap-[0.5rem] w-fit max-w-[12rem]"}>
                    <span>Contact Us</span>
                    <div className={"text-background/50 text-sm flex flex-col gap-[0.5rem]"}>
                        <span>owc.utsc.studentorg@utoronto.ca</span>
                        <span>
                        1265 Military Trail,<br/>
                        Scarborough,<br/>
                        ON M1C1A4
                    </span>
                        <div className={"flex flex-row gap-[0.5rem] mt-[0.5rem]"}>
                            {/*todo: actually add links*/}
                            <IoLogoDiscord size={25}/>
                            <IoLogoInstagram size={25}/>
                            <IoLogoWhatsapp size={25}/>
                        </div>
                    </div>
                </div>
                <div className={"flex flex-row w-fit gap-[4rem]"}>
                    <div className={"h-[10rem] flex flex-col gap-[0.5rem] w-fit max-w-[12rem]"}>
                        <span>Join the Outdoor Walking Club</span>
                        <div className={"text-background/50 text-sm flex flex-col gap-[0.5rem] h-full"}>
                            <span>Complete <a className={"underline"}
                                              href={"https://docs.google.com/forms/d/1NH0RS5d2sOsUWL2YMwjAzwrSBbPNVMK34X-YkKN8R3c"}>this</a> form to become a member.</span>
                        </div>
                    </div>
                    <div className={"h-[10rem] flex flex-col gap-[0.5rem] w-fit max-w-[12rem]"}>
                        <span>Navigation</span>
                        <div className={"text-background/50 text-sm flex flex-col gap-[0.5rem] h-full"}>
                            <NavbarPage pageName={"Home"} href={"/"}/>
                            <NavbarPage pageName={"About"} href={"/about"}/>
                            <NavbarPage pageName={"Blog"} href={"/blog"}/>
                            <NavbarPage pageName={"Events"} href={"/events"}/>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}