"use client"



import Link from "next/link"
import { useState } from "react"

const Page = () => {
  const [url, setUrl] = useState("")
  const [shorturl, setShorturl] = useState("")
  const [generated, setGenerated] = useState("")

  const generate = () => {
    const myHeaders = new Headers()
    myHeaders.append("Content-Type", "application/json")

    const raw = JSON.stringify({
      "url": url,
      "shorturl": shorturl
    })

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    }

    fetch("/api/generate", requestOptions)
      .then((response) => response.json())
      .then((result) => {
        console.log(result)
        setUrl("")
        setShorturl("")
        setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
        alert(result.message)
        

      })
      .catch((error) => console.error(error))
  }

  return (
    <div className="max-w-lg mx-auto bg-purple-100 my-16 p-8 flex flex-col gap-4">
      <h1 className="font-bold text-2xl ">Generate your short URLs.</h1>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Enter your url here"
          value={url}
          onChange={(e) => { setUrl(e.target.value) }}
          className="focus:outline-purple-600 px-4 py-2 bg-white rounded-md"

        />

        <input
          type="text"
          placeholder="Enter your preferred short url here"
          value={shorturl}
          onChange={(e) => { setShorturl(e.target.value) }}
          className="focus:outline-purple-600 px-4 py-2 bg-white rounded-md"
        />
        <button
          onClick={generate}
          className="bg-purple-500 rounded-md font-bold shadow-lg text-white py-1 px-3">Generate</button>
      </div>

      <div className="flex flex-col items-center">
        <span className="font-bold text-lg">Your generated URL: </span>
        <Link href={generated} target="_blank">{generated}</Link>
      </div>
    </div>
  )
}

export default Page
