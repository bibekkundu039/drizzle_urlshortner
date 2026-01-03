import { getAllLinks, saveLinks } from "../services/shortner.services.js";

export const getUrlShortnerForm = async (req, res) => {
  try {
    const links = await getAllLinks();
    res.render("index", { links, host: req.get("host") });
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};

const modifyUrl = (url) => {
  if (url.length > 40) {
    return url.slice(0, 40) + "...";
  }

  return url;
};

export const postUrlShortner = async (req, res) => {
  try {
    const { url, shortCode } = req.body;
    const finalShortCode =
      shortCode || Math.random().toString(36).substring(2, 8);

    if (!url) {
      return res.status(400).send("URL is required");
    }

    const shortUrl = modifyUrl(url);

    await saveLinks({ url: shortUrl, short_code: finalShortCode });
    res.redirect("/");
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
};
