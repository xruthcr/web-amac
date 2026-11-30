import './RescueMedia.css'

export type RescueImage = {
  src: string
  alt: string
}

type RescueMediaSharedProps = {
  className?: string
  compact?: boolean
}

export type RescueMediaProps = RescueMediaSharedProps &
  (
    | {
        image: RescueImage
        before?: never
        after?: never
        beforeLabel?: never
        afterLabel?: never
      }
    | {
        before: RescueImage
        after: RescueImage
        image?: never
        beforeLabel?: string
        afterLabel?: string
      }
  )

export function RescueMedia(props: RescueMediaProps) {
  const { className } = props
  const compact = props.compact ?? false
  const classes = [
    'rescue-media',
    props.image ? 'rescue-media--single' : 'rescue-media--comparison',
    compact ? 'rescue-media--compact' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (props.image) {
    return (
      <div className={classes}>
        <img
          className="rescue-media__image"
          src={props.image.src}
          alt={props.image.alt}
          loading="lazy"
        />
      </div>
    )
  }

  return (
    <div className={classes}>
      <figure className="rescue-media__figure">
        <img
          className="rescue-media__image"
          src={props.before.src}
          alt={props.before.alt}
          loading="lazy"
        />
        {props.beforeLabel && (
          <figcaption className="rescue-media__label rescue-media__label--before">
            {props.beforeLabel}
          </figcaption>
        )}
      </figure>

      <figure className="rescue-media__figure">
        <img
          className="rescue-media__image"
          src={props.after.src}
          alt={props.after.alt}
          loading="lazy"
        />
        {props.afterLabel && (
          <figcaption className="rescue-media__label rescue-media__label--after">
            {props.afterLabel}
          </figcaption>
        )}
      </figure>
    </div>
  )
}
