// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-write-ups",
          title: "write-ups",
          description: "Boxes, CTFs and hands-on security challenges.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/write-ups/index.html";
          },
        },{id: "nav-research",
          title: "research",
          description: "Deep dives into application security, offensive security and AI security.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/index.html";
          },
        },{id: "post-boxes-boxes-christmas-and-more-boxes",
        
          title: "Boxes, Boxes, Christmas, and More Boxes",
        
        description: "A public challenge to finish Lainkusanagi&#39;s OSCP-like list of Hack The Box and Proving Grounds Practice boxes before my OSCP exam on 3rd of February 2027.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/write-ups/2026/boxes-boxes-christmas-and-more-boxes/";
          
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
