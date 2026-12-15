export default function ProjectCard({ title, category, image, tags, onView }) {
  return (
    <article className="lift">
      <button onClick={onView} className="group block w-full text-left">
        <div className="flex aspect-[3/4] items-center justify-center overflow-hidden bg-stone-300 dark:bg-neutral-800">
          {image
            ? <img src={image} alt={title} className="h-full w-full object-cover grayscale transition duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0" />
            : <span className="text-7xl font-bold transition duration-500 ease-out group-hover:scale-125">{title[0]}</span>}
        </div>
        <h3 className="mt-3 font-semibold uppercase transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-sky-300">{title}</h3>
        <p className="text-sm">{category}: {tags.join(', ')}</p>
        <span className="text-sm font-semibold uppercase underline underline-offset-4 transition-all duration-300 group-hover:underline-offset-8">View details</span>
      </button>
    </article>
  )
}