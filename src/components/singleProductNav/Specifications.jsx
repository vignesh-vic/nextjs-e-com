import React from 'react'

const Specifications = ({ variants }) => {
  return (
      <div className="p-4 ">
          {/* <Product_Specifications /> */}
          <div className="product-details p-4 bg-white rounded shadow-lg">
              {variants &&
                  variants.attributes?.map(
                      (section, sectionIndex) => (
                          <div key={sectionIndex} className="section mb-6">
                              {/* Heading */}
                              <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                                  {section.heading}
                              </h2>

                              {/* Attributes */}
                              <div className="attributes md:w-[70%] space-y-4">
                                  {section.attributes.map((attribute, attrIndex) => (
                                      <div
                                          key={attrIndex}
                                          className="attribute grid grid-cols-2 gap-x-2"
                                      >
                                          <span className="block font-bold text-gray-700 text-sm text-[17px]">
                                              {attribute.key}
                                          </span>
                                          <span className="block text-gray-900 text-base">
                                              : {attribute.value}
                                          </span>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      )
                  )}
          </div>
      </div>
  )
}

export default Specifications
