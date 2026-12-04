export default function NavbarPage({pageName, href}: { pageName: string, href: string }) {
    return (
        <div className=" text-md">
            <a href={href} className="hover:cursor-pointer">
                {pageName}
            </a>
        </div>
    )
}