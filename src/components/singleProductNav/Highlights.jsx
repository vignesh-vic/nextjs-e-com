import React from 'react'

export const Highlights = ({ variants }) => {

    return (
        <div className="p-4 "
            dangerouslySetInnerHTML={variants?.highlights ? { __html: variants?.highlights } : undefined}>

        </div>
    )
}
