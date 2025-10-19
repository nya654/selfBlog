import Footer from "../components/footer";
import Header from "../components/header";
import PostCard from "../components/postCard";

export default function snippet(){
    return(
        <>
            <Header></Header>
            <div className="pt-20 bg-black min-h-screen">
                <div className="ml-[5%] mt-20">
                    <span className="text-5xl text-white font-bold block">最新片段</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-20">
                        <PostCard tags={[{id:1,tag:"测试"},{id:2,tag:"测试"},{id:3,tag:"测试"},{id:4,tag:"测试"},{id:5,tag:"测试"},{id:6,tag:"测试"}]} title="使用Shell脚本实现自动化打包前端项目并上传到云服务器" subtitle="本文介绍了如何使用Shell脚本实现自动打包前端项目并且上传到服务器上" Date={new Date()}/>
                        <PostCard tags={[{id:1,tag:"测试"},{id:2,tag:"测试"},{id:3,tag:"测试"},{id:4,tag:"测试"},{id:5,tag:"测试"},{id:6,tag:"测试"}]} title="使用Shell脚本实现自动化打包前端项目并上传到云服务器" subtitle="本文介绍了如何使用Shell脚本实现自动打包前端项目并且上传到服务器上" Date={new Date()}/>
                        <PostCard tags={[{id:1,tag:"测试"},{id:2,tag:"测试"},{id:3,tag:"测试"},{id:4,tag:"测试"},{id:5,tag:"测试"},{id:6,tag:"测试"}]} title="使用Shell脚本实现自动化打包前端项目并上传到云服务器" subtitle="本文介绍了如何使用Shell脚本实现自动打包前端项目并且上传到服务器上" Date={new Date()}/>
                        <PostCard tags={[{id:1,tag:"测试"},{id:2,tag:"测试"},{id:3,tag:"测试"},{id:4,tag:"测试"},{id:5,tag:"测试"},{id:6,tag:"测试"}]} title="使用Shell脚本实现自动化打包前端项目并上传到云服务器" subtitle="本文介绍了如何使用Shell脚本实现自动打包前端项目并且上传到服务器上" Date={new Date()}/>
                    </div>
                    
                </div>
                
            </div>
            <Footer></Footer>
        </>
    )
}