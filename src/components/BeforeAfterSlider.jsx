import ReactCompareSlider from 'react-compare-slider'
const beforeImg = '/images/before.jpg'
const afterImg = '/images/after.jpg'

export default function BeforeAfterSlider() {
  return (
    <ReactCompareSlider
      itemOne={<img src={beforeImg} alt="Before" className="w-full h-auto" />}
      itemTwo={<img src={afterImg} alt="After" className="w-full h-auto" />}
      className="rounded-lg shadow-md"
    />
  )
}
