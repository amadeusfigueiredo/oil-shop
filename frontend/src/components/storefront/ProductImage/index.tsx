import { ImgHTMLAttributes, useState } from "react"
export const ProductImage = ({
  src,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) => {
  const [failedSource, setFailedSource] = useState<string>()
  return (
    <img
      {...props}
      src={failedSource === src ? "/assets/product-placeholder.svg" : src}
      alt={alt ?? ""}
      onError={() => setFailedSource(src)}
    />
  )
}
