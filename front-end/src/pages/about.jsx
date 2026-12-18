
import React from "react";

const About = () => {
    return (
        <div className="bg-white text-gray-800">

            {/* Hero Section */}
            <section className="bg-amber-50 py-20 px-6 text-center">
                <h1 className="text-5xl font-bold text-amber-900 mb-6">
                    About Our Milk Tea
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-gray-600">
                    Every cup tells a story. We bring together quality ingredients,
                    delicious flavors, and a passion for creating the perfect
                    milk tea experience.
                </p>
            </section>

            {/* Our Story */}
            <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-12 items-center">

                <div>
                    <img
                        src="https://images.unsplash.com/photo-1558857563-b371033873b8?w=900"
                        alt="Delicious milk tea"
                        className="rounded-2xl shadow-lg w-full h-80 object-cover"
                    />
                </div>

                <div>
                    <h2 className="text-3xl font-bold text-amber-900 mb-5">
                        Our Story
                    </h2>
                    <p className="text-gray-600 leading-8 mb-4">
                        Our journey began with a simple love for milk tea.
                        We wanted to create a place where people could enjoy
                        refreshing drinks made with carefully selected ingredients.
                    </p>
                    <p className="text-gray-600 leading-8">
                        From classic milk tea to creative new flavors, every
                        drink is prepared with care to bring happiness to
                        our customers, one cup at a time.
                    </p>
                </div>
            </section>

            {/* Our Mission */}
            <section className="bg-amber-900 text-white py-16 px-6 text-center">
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="max-w-3xl mx-auto text-lg leading-8 text-amber-100">
                    Our mission is to serve delicious, high-quality milk tea
                    while creating memorable experiences. We believe that
                    a great drink can make someone's day a little brighter.
                </p>
            </section>

            {/* Why Choose Us */}
            <section className="max-w-6xl mx-auto py-16 px-6">
                <h2 className="text-3xl font-bold text-center text-amber-900 mb-12">
                    Why Choose Us?
                </h2>

                <div className="grid md:grid-cols-3 gap-8">

                    <div className="bg-amber-50 p-8 rounded-xl text-center">
                        <div className="text-4xl mb-4">🧋</div>
                        <h3 className="text-xl font-bold mb-3">Quality Ingredients</h3>
                        <p className="text-gray-600">
                            We focus on carefully selected ingredients
                            to create delicious drinks.
                        </p>
                    </div>

                    <div className="bg-amber-50 p-8 rounded-xl text-center">
                        <div className="text-4xl mb-4">❤️</div>
                        <h3 className="text-xl font-bold mb-3">Made With Love</h3>
                        <p className="text-gray-600">
                            Every cup is prepared with care and attention
                            to give you the best experience.
                        </p>
                    </div>

                    <div className="bg-amber-50 p-8 rounded-xl text-center">
                        <div className="text-4xl mb-4">✨</div>
                        <h3 className="text-xl font-bold mb-3">Unique Flavors</h3>
                        <p className="text-gray-600">
                            Explore a variety of flavors, from timeless
                            classics to exciting new creations.
                        </p>
                    </div>

                </div>
            </section>

            {/* Closing Section */}
            <section className="bg-amber-50 py-16 px-6 text-center">
                <h2 className="text-3xl font-bold text-amber-900 mb-4">
                    A Perfect Cup, Every Time
                </h2>
                <p className="text-gray-600 text-lg">
                    Thank you for being part of our milk tea journey!
                </p>
            </section>

        </div>
    );
};

export default About;
