import React from 'react'

const Description = ({ variants }) => {

    return (
        <div className="p-4"
            dangerouslySetInnerHTML={variants?.description ? { __html: variants.description } : undefined}>
        </div>
    )
}

export default Description