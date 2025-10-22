// src/components/Header.jsx
import { useState } from 'react'
import home from './img/home.svg'
import resource from './img/resource.svg'
import search from './img/search.svg'

const nav = [
	{ href: '#resource', label: 'RESOURCE CENTER' },
	{ href: '#blog', label: 'BLOG' },
	{ href: '#featured', label: 'FEATURED' },
	{ href: '#about', label: 'ABOUT' },
	{ href: '#contact', label: 'CONTACT' },
]

export default function Header() {
	const [open, setOpen] = useState(false)

	return (
		<header className='bg-white w-full'>
			<div className='mx-auto max-w-[1200px] overflow-visible px-4 sm:px-6'>
				<div className='grid grid-cols-[1fr_auto_1fr] items-center h-16'>
					<div className='flex items-center gap-5 overflow-hidden -mt-[10px]'>
						<a
							href='/'
							className='shrink-0 inline-flex items-center'
							aria-label='Home'
						>
							<img src={home} alt='' className='h-5 w-5' />
						</a>

						<nav className='hidden md:flex items-center gap-6 text-[14px] tracking-[0.02em] uppercase text-gray-700 flex-nowrap -mt-[1px]'>
							{nav.map(n => (
								<a
									key={n.href}
									href={n.href}
									className='whitespace-nowrap hover:text-gray-900 transition'
								>
									{n.label}
								</a>
							))}
						</nav>

						<button
							className='md:hidden rounded p-2 hover:bg-gray-100'
							onClick={() => setOpen(v => !v)}
							aria-label='Toggle menu'
						>
							<span className='block w-5 h-0.5 bg-gray-900 mb-1' />
							<span className='block w-5 h-0.5 bg-gray-900 mb-1' />
							<span className='block w-5 h-0.5 bg-gray-900' />
						</button>
					</div>

					{/* CENTER: выступающий логотип без absolute */}
					<div className='flex justify-center overflow-visible'>
						<a
							href='/'
							className='-mt-3 h-[100px] w-[150px] bg-[#F05A37] text-white shadow-md
                         flex flex-col items-center justify-center gap-1 z-10'
						>
							<img src={resource} alt='Resource' className='h-25 w-30' />
						</a>
					</div>
					<div className='flex justify-end'>
						<form
							onSubmit={e => e.preventDefault()}
							className='hidden sm:flex items-center w-[390px] h-[42px]
                         bg-white ring-1 ring-inset ring-gray-300 rounded-none -mt-[10px]'
						>
							<span className='pl-3 pr-2 flex items-center'>
								<img src={search} alt='' className='h-6 w-6 opacity-70' />
							</span>
							<input
								type='search'
								placeholder='Search website...'
								className='flex-1 h-full px-2 text-sm outline-none placeholder:text-gray-500'
							/>
							<button
								type='submit'
								className='h-full px-4 text-xs font-medium text-white
                           bg-gray-400 hover:bg-gray-500 rounded-none border-l border-gray-300'
							>
								Search
							</button>
						</form>
					</div>
				</div>
			</div>

			<div className='border-b border-gray-200 w-full' />
			{open && (
				<nav className='md:hidden border-b border-gray-200'>
					<ul className='mx-auto max-w-[1200px] px-4 sm:px-6 py-2 text-sm uppercase tracking-[0.18em]'>
						{nav.map(n => (
							<li key={n.href}>
								<a
									href={n.href}
									onClick={() => setOpen(false)}
									className='block px-2 py-2 hover:bg-gray-100 whitespace-nowrap'
								>
									{n.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			)}
		</header>
	)
}
