type tech = {
    name: string,
    icon: string
}

export type socialType = {
    icon: string;
    link: string;
    name: string;
}

export type workData = {
    name: string;
    slug: string;
    imageCover: string;
    tech: tech[];
    link: string;
}


export const social:socialType[] = [
    {
        icon: "/instagram.svg",
        link: "https://www.instagram.com/yogadharma21_/",
        name: "Twitter"
    },
    {
        icon: "/linkedin.svg",
        link: "https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/",
        name: "Linkedin"
    },
    {
        icon: "/github.svg",
        link: "https://github.com/YogaDharma21/",
        name: "Github"
    }
]

export const workData = [
    {
        name: "Project 1",
        slug: "project-1",
        imageCover: "/project1.png",
        link:"/work/project-1",
        tech: [
            {
                name: "React",
                icon: "/react.svg"
            },
            {
                name: "Tailwind",
                icon: "/tailwind.svg"
            }
        ]
    },
    {
        name: "Project 2",
        slug: "project-2",
        imageCover: "/project2.png",
        link:"/work/project-2",
        tech: [
            {
                name: "React",
                icon: "/react.svg"
            },
            {
                name: "Tailwind",
                icon: "/tailwind.svg"
            }
        ]
    },
    {
        name: "Project 3",
        slug: "project-3",
        imageCover: "/project3.png",
        link:"/work/project-3",
        tech: [
            {
                name: "React",
                icon: "/react.svg"
            },
            {
                name: "Tailwind",
                icon: "/tailwind.svg"
            }
        ]
    },{
        name: "Project 4",
        slug: "project-4",
        imageCover: "/project4.png",
        link:"/work/project-4",
        tech: [
            {
                name: "React",
                icon: "/react.svg"
            },
            {
                name: "Tailwind",
                icon: "/tailwind.svg"
            }
        ]
    }
]

export const workDataDetail = [

]
