"use client"

import { useState } from "react"

const Page = () => {
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [generated, setGenerated] = useState(false)

  const handleChange = () => {

  }

  return (
    <div className="max-w-lg mx-auto bg-purple-100 my-16 p-8 flex flex-col gap-4">
      <h1 className="font-bold text-2xl ">Generate your short URLs.</h1>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter your url here"
          value={url}
          onChange={(e)=>{setUrl(e.target.value)}}
          className="focus:outline-purple-600 px-4 py-2 bg-white rounded-md"

        />

        <input
          type="text"
          placeholder="Enter your preferred short url here"
          value={shortUrl}
          onChange={(e)=>{setShortUrl(e.target.value)}}
          className="focus:outline-purple-600 px-4 py-2 bg-white rounded-md"
        />
        <button className="bg-purple-500 rounded-md font-bold shadow-lg text-white py-1 px-3">Generate</button>
      </div>
    </div>
  )
}

export default Page
