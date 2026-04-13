import React from 'react'

const Card = (props) => {
  return (
    <>
        
      <section
        className="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg"
        aria-label="User ID card"
      >
        <div
          className="mx-auto mb-3 grid h-18 w-18 place-items-center rounded-full bg-slate-900 text-lg font-bold text-white"
          aria-hidden="true"
        >
          AS
        </div>

        <h1 className="text-xl font-semibold text-slate-900">{props.username}</h1>
        <p className="mt-1 mb-4 text-sm text-slate-600">Frontend Developer</p>

        <div className="border-t border-slate-200 pt-3 text-left">
          <p className="my-2 flex items-center justify-between gap-3">
            <span className="text-sm text-slate-500">ID</span>
            <strong className="text-sm text-slate-900">USR-1024</strong>
          </p>
          <p className="my-2 flex items-center justify-between gap-3">
            <span className="text-sm text-slate-500">Email</span>
            <strong className="text-sm text-slate-900">{props.email}</strong>
          </p>
          <p className="my-2 flex items-center justify-between gap-3">
            <span className="text-sm text-slate-500">Phone</span>
            <strong className="text-sm text-slate-900">+91 98765 43210</strong>
          </p>
        </div>
      </section>
   
    </>
  )
}

export default Card