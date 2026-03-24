import * as fs from "node:fs/promises"
import * as http from "http"
import { spawn } from "child_process"
import {WebSocketServer} from "ws"

let webSocket = new WebSocketServer({port: 7000})

let sassCode =""

let sassSpawn = spawn("sass index.sass --no-source-map",{shell: true, cwd: process.cwd()})

sassSpawn.stdout.on("data", (d,e)=>{
    sassCode = d.toString()
})

sassSpawn.stderr.on("data", (d,e)=>{
    console.log(d.toString())
})

sassSpawn.on("close", ()=>{
    console.log("ran sass")
    body()
})

function body(){
http.createServer(async (req,res)=>{
    let reqURL = req.url.split('?')[0]

    if (reqURL == "/"){
        res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"})

        let folderHTML
        let debug = false

        if (debug == true){
            folderHTML = await fs.readFile("./Client/html/index.html","utf8")
        }
        else{
            folderHTML = await fs.readFile("./Client/html/users.html","utf8")
        }
        

        res.end(folderHTML)

        console.log("new client")
    }
    else if(reqURL == "/index.css"){
        res.writeHead(200, {"Content-Type": "text/css"})
        res.end(sassCode)
    }
    else{
        let result;
        
        try{
            result = await fs.readFile(reqURL.slice(1))
        }
        catch (e){
            res.writeHead(404, {"Content-Type": "text/html; charset=utf-8"})
            res.end()
            console.log(`sent 404 on url ${req.url}`)
            return
        }
        
        let contentType = ""
        let readAs = "charset=utf-8"
        if (reqURL.endsWith(".js")){
            contentType = "application/javascript"
        }
        else if (reqURL.endsWith(".html")){
            contentType = "text/html"
        }
        else if (reqURL.endsWith(".css")){
            contentType = "text/css"
        }
        else if (reqURL.endsWith(".png")){
            contentType = "image/png"
            readAs = ""
        }
        else if (reqURL.endsWith(".ico")){
            contentType = "image/x-icon"
            readAs = ""
        }
        else if (reqURL.endsWith(".jpg")){
            contentType = "image/jpg"
            readAs = ""
        }     
        res.writeHead(200, {"Content-Type": contentType + "; " + readAs})   
        res.end(result)
    }
    
}).listen(8000)

let spawnOp = spawn("xdg-open http://localhost:8000",{shell: true,cwd: process.cwd()})

console.log("editor listens on:\nhttp://localhost:8000")
}

//websocket code
webSocket.on("connection", (ws)=>{
    ws.on("message", async (data)=>{
        let messageObj = JSON.parse(data.toString())

        if (messageObj.command == "ls"){
            let Spawn = spawn("ls",messageObj.conditions,{cwd: messageObj.cwd})

            Spawn.stdout.on("data", function(data){
                let object = {id: messageObj.id,output: data.toString(),command: "ls"}
                let json = JSON.stringify(object)
                ws.send(json)
            })
        }
        else if(messageObj.command == "cat"){
            try{
            let data = await fs.readFile(`${messageObj.cwd}/${messageObj.conditions[0]}`,"utf8")

            let object = {id: messageObj.id,output: data,command: "cat"}
            object.output = data
            let json = JSON.stringify(object)

            console.log(`cat data ${data}\nand\n${json}`)

            ws.send(json)}
            catch (e){
                console.log(`failed to read file${e.message}`)
            }
        }
        else if(messageObj.command == "write"){
            await fs.writeFile(messageObj.cwd+"/"+messageObj.conditions[0],messageObj.conditions[1],"utf8")
        }
        else if(messageObj.command == "get users"){
            let object = {output: "",command: "get users"}
            object.output = await fs.readFile("./demos/users.json","utf8")
                
            let json = JSON.stringify(object)

            console.log(`get users data ${object.output}`)

            ws.send(json)
        }
        else if(messageObj.command == "add user"){
            let data = await fs.readFile("./demos/users.json","utf8")
            let dataObj = JSON.parse(data)

            dataObj[messageObj.name] = true

            await fs.writeFile("./demos/users.json", JSON.stringify(dataObj), "utf8")
            
            console.log("making folders");

            let Spawn = spawn(`cp -r template "users/${messageObj.name}"`, 
                              {shell: true, 
                                cwd: "/home/projects/stackblitz-starters-6j44ofnl/demos"
                            })

            Spawn.stderr.on("data", function(data){
                console.log(`failed making user folders    ${data.toString()}`)
            })
            ws.send(JSON.stringify({command: "made user files"}))
        
        }
        else if(messageObj.command == "remove user"){
            let data = await fs.readFile("./demos/users.json","utf8")
            let dataObj = JSON.parse(data)

            delete dataObj[messageObj.name]

            await fs.writeFile("./demos/users.json", JSON.stringify(dataObj), "utf8")

            let Spawn = spawn(`rm -r "${messageObj.name}"`, 
                              {shell: true, 
                                cwd: "/home/projects/stackblitz-starters-6j44ofnl/demos/users"
                            })

            Spawn.stderr.on("data", function(data){
                console.log(`failed deleating user folders    ${data.toString()}`)
            })
        }
        else if(messageObj.command == "make file"){
            await fs.writeFile(messageObj.cwd+"/"+messageObj.fileName, "", "utf8")
        }
        else if(messageObj.command == "delete file"){
            await fs.rm(messageObj.cwd+"/"+messageObj.fileName, {recursive: true})
        }
        console.log(`received ws data  ${data}`)
    })
})








