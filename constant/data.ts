type tech = {
    name: string,
    icon: string
}

export type socialType = {
    icon: string;
    link: string;
    name: string;
}

export type workType = {
    name: string;
    slug: string;
    imageCover: string;
    tech: tech[];
    link: string;
}

export type experienceType = {
    icon: string;
    name: string;
    role: string;
    time: string;
}

export type majorType = {
    icon: string;
    name: string;
    time: string;
    department: string;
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

export const workData:workType[] = [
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

export const experienceData:experienceType[] = [
    {
        icon: "/balitop.svg",
        name: "Balitop Digima Solution",
        role: "Fullstack Developer",
        time: "2022 - 2023"
    }
]

export const majorData:majorType[] = [
    {
        icon: "/itb.svg",
        name: "ITB STIKOM BALI",
        time: "2024 - 2028",
        department: "Information Technology"
    },
    {
        icon: "/smkti.svg",
        name: "SMK TI BALI GLOBAL",
        time: "2021 - 2024",
        department: "Software Engineering"
    }
]
