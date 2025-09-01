import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'
import { preview } from 'vite'
import { asyncThunkCreator } from '@reduxjs/toolkit'

export default function RTE(name, control, label, defaultValue = '') {
    return (
        <div className='w-full'>test
            {label && <label className='inline-b lock mb-1 pl-1'>
                {label}</label>}

            <Controller
                name={name || "content"}
                control={control}
                render={({ field: { onChange } }) => (
                    <Editor
                        initialValue={defaultValue}
                        init={{
                            initialValue: defaultValue,
                            height: 500,
                            menubar: true,
                            plugins: [
                                "image",
                                "advlist",
                                "autolink",
                                "lists",

                                "link",
                                "image",
                                " charmap",
                                " preview",
                                "searchreplace",
                                "visualblocks",
                                "code",
                                "fullscreen",
                                " insertdatetime",
                                "Media",
                                "table",
                                "code",
                                " help",
                                "wordcount",
                                "anchor",

                            ],
                            toolbar:
                                "undo redo | blocks | " +
                                "bold italic forecolor | alignleft aligncenter " +
                                "alignright alignjustify | bullist numlist outdent indent | " +
                                "removeformat | help | image | link | anchor",
                            content_style:
                                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",


                        }}

                        onEditorChange={onChange}
                    />

                )}


            />
        </div>
    )
}