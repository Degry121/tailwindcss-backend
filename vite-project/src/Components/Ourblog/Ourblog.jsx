import React from 'react'
import back from './img/back.png'
import city from './img/city.png'
import kid from './img/kid.png'
import manhell from './img/manhell.png'
import photograf from './img/photograf.png'

export default function OurBlog() {
	return (
		<section className='bg-gray-50 py-20'>
			<div className='mx-auto max-w-7xl px-8 lg:px-12'>
				{/* Header */}
				<div className='mb-12'>
					<h2 className='text-4xl font-semibold text-gray-900 lg:text-5xl'>
						Recently in our Photography{' '}
						<span className='relative inline-block text-orange-500'>
							Blog
							<span className='absolute bottom-0 left-0 h-0.5 w-full bg-orange-500'></span>
						</span>
						.
					</h2>
				</div>

				<div className='space-y-6 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-6'>
					{/* Left Column - KID photo (smaller, 400px height) with overlay block */}
					<div className='relative'>
						<img
							src={kid}
							alt='Landscape with photographer'
							className='w-full object-cover shadow-lg'
							style={{ height: '780px' }}
						/>
						{/* Overlay white block 430x309 at bottom - no rounded */}
						<div
							className='absolute bottom-0 left-0 bg-white p-6 shadow-lg'
							style={{ width: '430px', height: '309px' }}
						>
							<h3 className='mb-3 text-2xl font-semibold text-gray-900'>
								Photographers Who Changed the World forever
							</h3>
							<p className='mb-6 text-sm leading-relaxed text-gray-600'>
								Debitts ero dictus ea eum lobortissem quis dolore repudiandae.
								Est hic quod et similique ullam et. Ipsum ipsum temporibus que
								ea natus enim ense officia nulla.
							</p>
							<div className='flex items-center gap-3'>
								<img
									src={manhell}
									alt='Robert Brown'
									className='h-10 w-10 object-cover'
								/>
								<div>
									<p className='text-sm font-semibold text-gray-900'>
										Robert Brown
									</p>
									<p className='text-xs text-gray-500'>on September 13, 2019</p>
								</div>
							</div>
						</div>
					</div>

					{/* Right Column - CITY right of KID, then PHOTOGRAF with text under, then PURPLE under all */}
					<div className='space-y-6'>
						{/* Top - CITY photo (376x240, no rounded/border) */}
						<div className='relative overflow-hidden'>
							<img
								src={city}
								alt='City street'
								className='h-[240px] w-[376px] object-cover transition-transform duration-300'
							/>
						</div>

						{/* Middle - PHOTOGRAF photo (376x240, no rounded) with description block overlay inside photo */}
						<div className='relative overflow-hidden'>
							<img
								src={photograf}
								alt='Photographer portrait'
								className='h-[240px] w-[376px] object-cover transition-transform duration-300'
							/>
							{/* Description block as overlay inside photo - no rounded, positioned at bottom */}
							<div
								className='absolute bottom-0 left-0 bg-white p-4 '
								style={{ width: '301px', height: '112px' }}
							>
								<p className='mb-2 text-xs text-gray-500'>Sep 13, 2019</p>
								<h3 className='text-base font-semibold text-gray-900'>
									7 Things About Photography Your Boss Wants To Know
								</h3>
							</div>
						</div>

						{/* Bottom - Purple CTA block under everything - no rounded */}
						<div
							className='p-15 text-white shadow-lg w-[376px] h-[110]'
							style={{
								backgroundImage: `url(${back})`,
								backgroundSize: 'cover',
								backgroundPosition: 'center',
								height: '309px',
							}}
						>
							<div className='relative z-10 flex h-full flex-col justify-between'>
								<div>
									<h3 className='mb-3 text-3  text-3xl font-semibold'>
										Visit Full Blog
									</h3>
									<p className='mb-6 text-lg text-white/90'>
										Lorem ipsum dolor sit amet, consectetur adipiscing elit.
									</p>
								</div>
								<a
									href='#'
									className='inline-flex items-center text-lg text-orange-400 hover:text-orange-300 transition-colors'
								>
									Visit Blog
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
