import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initGSAP } from '../utils/gsapInit'

interface TimeLeft {
    days: number
    hours: number
    minutes: number
    seconds: number
}

function ComingSoon() {
    const launchDate = new Date('December 20, 2025 00:00:00').getTime()
    const prevTimeRef = useRef<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    const daysRef = useRef<HTMLDivElement>(null)
    const hoursRef = useRef<HTMLDivElement>(null)
    const minutesRef = useRef<HTMLDivElement>(null)
    const secondsRef = useRef<HTMLDivElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    })

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date().getTime()
            const difference = launchDate - now

            if (difference > 0) {
                const newTime = {
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000),
                }

                // Animate number changes
                if (prevTimeRef.current.days !== newTime.days && daysRef.current) {
                    gsap.fromTo(daysRef.current, 
                        { rotationX: 90, opacity: 0 },
                        { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
                    )
                }
                if (prevTimeRef.current.hours !== newTime.hours && hoursRef.current) {
                    gsap.fromTo(hoursRef.current,
                        { rotationX: 90, opacity: 0 },
                        { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
                    )
                }
                if (prevTimeRef.current.minutes !== newTime.minutes && minutesRef.current) {
                    gsap.fromTo(minutesRef.current,
                        { rotationX: 90, opacity: 0 },
                        { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
                    )
                }
                if (prevTimeRef.current.seconds !== newTime.seconds && secondsRef.current) {
                    gsap.fromTo(secondsRef.current,
                        { rotationX: 90, opacity: 0 },
                        { rotationX: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
                    )
                }

                prevTimeRef.current = newTime
                setTimeLeft(newTime)
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
            }
        }

        calculateTimeLeft()
        const interval = setInterval(calculateTimeLeft, 1000)

        return () => clearInterval(interval)
    }, [launchDate])

    // ScrollTrigger animation for the container
    useEffect(() => {
        if (typeof window === 'undefined') return
        initGSAP()
        
        if (containerRef.current) {
            gsap.fromTo(containerRef.current,
                { opacity: 0, scale: 0.95, y: 40 },
                {
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none none',
                    },
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    immediateRender: false,
                }
            )
        }
    }, [])

    return (
        <section id="coming-soon" className="py-24 px-6 bg-bg-primary">
            <div className="max-w-4xl mx-auto">
                <div ref={containerRef} className="bg-bg-secondary border border-border rounded-lg p-8 md:p-12 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="text-accent text-sm font-semibold uppercase tracking-wider mb-4 mono">Coming Soon</div>
                        <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">Jual Bagasi</h2>
                        <p className="text-lg text-text-muted mb-8 leading-relaxed max-w-2xl mx-auto">
                            Coming soon, help you share your luggage with rating system and more protection.
                        </p>
                    </div>
                    <div className="mb-8">
                        <div className="text-center mb-6">
                            <p className="text-text-muted mb-4">Launching on December 20, 2025</p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            <div className="text-center">
                                <div 
                                    ref={daysRef}
                                    className="text-3xl md:text-5xl font-bold text-accent mb-2"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {timeLeft.days}
                                </div>
                                <div className="text-sm md:text-base text-text-muted uppercase tracking-wider">
                                    Days
                                </div>
                            </div>
                            <div className="text-center">
                                <div 
                                    ref={hoursRef}
                                    className="text-3xl md:text-5xl font-bold text-accent mb-2"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {timeLeft.hours}
                                </div>
                                <div className="text-sm md:text-base text-text-muted uppercase tracking-wider">
                                    Hours
                                </div>
                            </div>
                            <div className="text-center">
                                <div 
                                    ref={minutesRef}
                                    className="text-3xl md:text-5xl font-bold text-accent mb-2"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {timeLeft.minutes}
                                </div>
                                <div className="text-sm md:text-base text-text-muted uppercase tracking-wider">
                                    Minutes
                                </div>
                            </div>
                            <div className="text-center">
                                <div 
                                    ref={secondsRef}
                                    className="text-3xl md:text-5xl font-bold text-accent mb-2"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {timeLeft.seconds}
                                </div>
                                <div className="text-sm md:text-base text-text-muted uppercase tracking-wider">
                                    Seconds
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ComingSoon
