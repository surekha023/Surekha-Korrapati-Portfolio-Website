import React from 'react';
import { Code, Palette, Zap } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm a passionate Full Stack developer skilled in Java technologies, crafting efficient and seamless web experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">My Journey</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Started as a curious computer science student, I've evolved into a full-stack developer
                with a keen eye for design. My journey has taken me through startups and established
                companies, where I've learned to balance technical excellence with user needs.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Beyond coding, I love exploring emerging technologies, contributing to projects that make a difference, and sharing knowledge with aspiring developers. For me, web development isn’t just about writing code—it’s about crafting meaningful experiences that connect people and technology.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-blue-100 rounded-lg mr-4">
                  <Code className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Clean Code</h3>
              </div>
              <p className="text-gray-600">
                I write maintainable, scalable code that follows best practices and industry standards.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-teal-100 rounded-lg mr-4">
                  <Palette className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Design Thinking</h3>
              </div>
              <p className="text-gray-600">
                Every project starts with understanding users and crafting experiences that delight.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-orange-100 rounded-lg mr-4">
                  <Zap className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Innovation</h3>
              </div>
              <p className="text-gray-600">
                I stay current with emerging technologies and love exploring new ways to solve problems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;