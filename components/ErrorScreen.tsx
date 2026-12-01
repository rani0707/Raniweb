import { ERROR_STYLESHEET, errorMarkup, type ErrorCode } from '@/lib/error-pages'

export default function ErrorScreen({ code }: { code: ErrorCode }) {
  // Keep the static stylesheet in the error markup so React loads it only when the boundary renders.
  return <div className="error-page" dangerouslySetInnerHTML={{ __html: ERROR_STYLESHEET + errorMarkup(code) }} />
}
