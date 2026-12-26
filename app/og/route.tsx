import { ImageResponse } from "next/og"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get("title")
  const description = searchParams.get("description")

  return new ImageResponse(
    (
      <div tw="flex h-full w-full bg-black text-white">
        <div tw="flex border absolute border-stone-700 border-dashed inset-y-0 left-16 w-[1px]" />
        <div tw="flex border absolute border-stone-700 border-dashed inset-y-0 right-16 w-[1px]" />
        <div tw="flex border absolute border-stone-700 inset-x-0 h-[1px] top-16" />
        <div tw="flex border absolute border-stone-700 inset-x-0 h-[1px] bottom-16" />
        <div tw="flex absolute flex-row bottom-24 right-24 text-white">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="20.3 172.77 471.4 166.46" width={136} height={48}>
            <path
              fill="#FFFFFF"
              d="M156.52 172.77L174.42 201.05L303.17 201.05L223.1 339.23L125.13 172.77ZM100.37 172.77L198.34 339.23L166.95 339.23L149.05 310.95L20.3 310.95ZM100.37 223.66L65.1 282.41L135.23 282.41ZM258.37 229.59L188.24 229.59L223.1 288.34Z"
            />
            <path
              fill="#EC4899"
              d="M327.93 201.05L359.31 201.05L312.17 282.41L357.03 282.41L404.17 201.05L435.55 201.05L371.87 310.95L264.25 310.95ZM460.32 201.05L491.7 201.05L428.01 310.95L396.63 310.95Z"
            />
          </svg>
        </div>
        <div tw="flex flex-col absolute w-[896px] justify-center inset-32">
          <div
            tw="tracking-tight flex-grow-1 flex flex-col justify-center leading-[1.1]"
            style={{
              textWrap: "balance",
              fontWeight: 600,
              fontSize: title && title.length > 20 ? 64 : 80,
              letterSpacing: "-0.04em",
            }}
          >
            {title}
          </div>
          <div
            tw="text-[40px] leading-[1.5] flex-grow-1 text-stone-400"
            style={{
              fontWeight: 500,
              textWrap: "balance",
            }}
          >
            {description}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 628,
    },
  )
}
