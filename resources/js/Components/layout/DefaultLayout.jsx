import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

export default function DefaultLayout({ children }){
    const [sidebarShow, setSidebarShow] = useState(true)
    const [unfoldable, setUnfoldable] = useState(false)

    return (
        <div>
            <Sidebar 
                sidebarShow={sidebarShow} 
                setSidebarShow={setSidebarShow} 
                unfoldable={unfoldable} 
                setUnfoldable={setUnfoldable} 
            />
            <div className="wrapper d-flex flex-column min-vh-100">
                <Header 
                    sidebarShow={sidebarShow} 
                    setSidebarShow={setSidebarShow} 
                />
                <div className="body flex-grow-1 px-3">
                    {children}
                </div>
                <Footer />
            </div>
        </div>
    );
}
