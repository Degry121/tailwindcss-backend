import React from 'react'
import backcolor from './img/backcolor.png'
import backphoto from './img/backphoto.png'
import woman from './img/woman.png'
import men from './img/men.png'
import chilman from './img/chilman.png'

export default function Welcome() {
	return (
		<section className='bg-white relative'>
			{/* Top Badge */}
			<div className='flex justify-center'>
				<span className='rounded-b-md bg-orange-500 px-4 py-1.5 text-xs font-semibold tracking-widest text-white uppercase'>
					Resource
				</span>
			</div>

			{/* Hero Section */}
			<div
				className='relative h-[550px] bg-cover bg-center'
				style={{ backgroundImage: `url(${backphoto})` }}
			>
				<div className='mx-auto flex h-full max-w-7xl items-center px-8 lg:px-12'>
					<div className='max-w-xl'>
						<h1 className='text-5xl font-semibold leading-tight text-gray-900 lg:text-6xl'>
							The{' '}
							<span className='relative inline-block text-emerald-600'>
								most complete
								<span className='absolute bottom-1 left-0 h-1 w-full bg-emerald-500'></span>
							</span>
							<br />
							Photography resource.
						</h1>
						<p className='mt-6 max-w-lg text-base leading-relaxed text-gray-700'>
							Welcome at Template Resource. This template is packed with useful
							features to build out your own resource website.
						</p>
						<div className='mt-10 flex flex-wrap gap-5'>
							<a
								href='#'
								className='inline-block bg-orange-500 px-7 py-4 text-left text-white shadow-md hover:bg-orange-600 transition-colors'
							>
								<div className='font-semibold text-sm leading-tight'>
									Visit our Blog
								</div>
								<div className='text-xs text-orange-100 mt-0.5'>
									Stories, News & Info
								</div>
							</a>
							<a
								href='#'
								className='inline-block border border-gray-300 bg-white px-7 py-4 text-left text-gray-900 shadow-sm hover:bg-gray-50 transition-colors'
							>
								<div className='font-semibold text-sm leading-tight'>
									Resource Center
								</div>
								<div className='text-xs text-gray-500 mt-0.5'>
									Tips, Tricks & Tutorials
								</div>
							</a>
						</div>
					</div>
				</div>
			</div>

			{/* Bottom Section */}
			<div className='bg-white relative'>
				<div className='mx-auto max-w-7xl px-8 py-20 lg:px-12'>
					<div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16'>
						{/* Left Side - How can we help you */}
						<div className='lg:col-span-5'>
							<div className='flex flex-col gap-10 md:flex-row md:gap-8'>
								<h2 className='text-4xl font-semibold leading-tight text-emerald-600 lg:text-5xl flex-shrink-0'>
									How can
									<br />
									we help
									<br />
									you?
								</h2>
								<ul className='flex-1 space-y-4 text-base text-gray-700 pt-2'>
									<li>
										<a
											href='#'
											className='hover:text-emerald-600 transition-colors'
										>
											Visit our Blog
										</a>
									</li>
									<li>
										<a
											href='#'
											className='hover:text-emerald-600 transition-colors'
										>
											Photographers Resources Library
										</a>
									</li>
									<li>
										<a
											href='#'
											className='hover:text-emerald-600 transition-colors'
										>
											Featured Stories
										</a>
									</li>
									<li>
										<a
											href='#'
											className='hover:text-emerald-600 transition-colors'
										>
											Get Full Access Today!
										</a>
									</li>
								</ul>
							</div>
						</div>

						{/* Right Side - Placeholder for spacing */}
						<div className='lg:col-span-7'></div>
					</div>
				</div>
			</div>

			{/* Meet our Writers Card - Positioned Absolutely */}
			<div className='absolute right-0 top-[430px] z-20'>
				<div
					className='h-[305px] w-[600px] overflow-hidden rounded-l-2xl p-8 text-white shadow-2xl'
					style={{
						backgroundImage: `url(${backcolor})`,
						backgroundSize: '75vh',
						backgroundPosition: 'center',
					}}
				>
					<div className='relative z-10 flex h-full flex-col justify-between'>
						<div>
							<h3 className='text-xl font-semibold mb-3'>Meet our Writers</h3>
							<p className='max-w-md text-sl leading-relaxed text-white/90'>
								We've got a professional team of
								<br /> professional photographers providing you
								<br /> with resources.
							</p>
						</div>

						<div className='flex items-center'>
							<div className='flex items-center mr-3'>
								<img
									src={woman}
									alt='Writer'
									className='rounded-lg object-cover relative z-0'
									style={{
										height: '140px',
										width: '140px',
										marginRight: '-90px',
									}}
								/>
								<img
									src={men}
									alt='Writer'
									className='rounded-lg object-cover relative z-10 mt-5'
									style={{
										height: '140px',
										width: '140px',
										marginRight: '-90px',
									}}
								/>
								<img
									src={chilman}
									alt='Writer'
									className='rounded-lg object-cover relative z-0'
									style={{ height: '140px', width: '140px' }}
								/>
							</div>
							<a
								href='#'
								className=' bg-emerald-500 px-7 py-2.5 text-sm font-semibold lowercase text-white hover:bg-emerald-600 transition-colors whitespace-nowrap mr-50 z-12'
							>
								meet our team
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
