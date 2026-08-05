import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from 'framer-motion'
import ImageFilters from '../components/ImageFilters'

const Result = () => {

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [image, setImage] = useState(assets.sample_img_1)

  const { generateImage, token, setShowLogin } = useContext(AppContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    // Must be logged in to generate
    if (!token) {
      scrollTo(0, 0)
      return setShowLogin(true)
    }

    setLoading(true)
    if (input) {
      const image = await generateImage(input)
      if (image) {
        setIsImageLoaded(true)
        setImage(image)
      }
    }
    setLoading(false)
  }

  return (
    <motion.form onSubmit={onSubmitHandler} className='flex flex-col min-h-[90vh] justify-center items-center'
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >

      {/* ── Before image: placeholder + prompt ── */}
      {!isImageLoaded && (
        <div>
          <div className='relative'>
            <img className='max-w-sm rounded' src={image} alt="" />
            <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading ? 'w-full transition-all duration-[10s]' : 'w-0'}`} />
          </div>
          <p className={!loading ? 'hidden' : 'text-center mt-2 text-sm text-gray-400'}>Generating your image...</p>
        </div>
      )}

      {!isImageLoaded && (
        <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
          <input onChange={e => setInput(e.target.value)} value={input} className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 grey-placeholder' type="text" placeholder='Describe what you want to generate' />
          <button type='submit' className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full'>Generate</button>
        </div>
      )}

      {/* ── After image: full filter editor ── */}
      {isImageLoaded && (
        <>
          <ImageFilters
            image={image}
            onDownload={() => {
              const a = document.createElement('a')
              a.href = image
              a.download = 'imagify-result.png'
              a.click()
            }}
          />
          <div className='flex gap-2 flex-wrap justify-center mt-4'>
            <p
              onClick={() => setIsImageLoaded(false)}
              className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer hover:bg-zinc-100 transition'
            >
              Generate Another
            </p>
          </div>
        </>
      )}

    </motion.form>
  )
}

export default Result