import Project from "../models/Project.js";

/**
 * ye use krni hai (done)
 * @desc Create a new project
 * @route POST /api/projects
 */
export const createProject = async (req, res) => {
  try {
    const {
      projectName,
      projectType,
      location,
      description,
      projectImages,
      supportingDocs,
      creditsAvailable,
      pricePerCredit,
      co2Stored,
      ownerAddress,
      projectArea,
      vintage,
      developerName,
      benefits,
      sdgGoals,
    } = req.body;

    const project = new Project({
      projectName,
      projectType,
      location,
      description,
      projectImages,
      supportingDocs,
      creditsAvailable,
      pricePerCredit,
      co2Stored,
      ownerAddress,
      projectArea,
      vintage,
      developerName,
      benefits,
      sdgGoals,
      owner: req.user._id, // from auth middleware
    });

    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: "Error creating project", error });
  }
};

/**
 * @desc Update a project (only by owner, if not verified)
 * @route PUT /api/projects/:id
 */
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (project.verified) {
      return res
        .status(400)
        .json({ message: "Verified projects cannot be updated" });
    }

    Object.assign(project, req.body);
    await project.save();

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Error updating project", error });
  }
};

/**
 * @desc Delete a project (owner or admin, only if not verified)
 * @route DELETE /api/projects/:id
 */
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (
      project.owner.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (project.verified) {
      return res
        .status(400)
        .json({ message: "Verified projects cannot be deleted" });
    }

    await project.deleteOne();
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting project", error });
  }
};

/**
 * @desc Get all projects (with filters)
 * @route GET /api/projects
 */
export const getProjects = async (req, res) => {
  try {
    
    const projects = await Project.find({}).populate("owner", "name email");
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching projects", error });
  }
};

/**
 * ye use krni hai
 * @desc Get single project by ID
 * @route GET /api/projects/:id
 */
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email")
      .populate("verifiedBy", "name email");

    if (!project) return res.status(404).json({ message: "Project not found" });

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Error fetching project", error });
  }
};

/**
 * @desc Get projects created by logged-in user
 * @route GET /api/projects/my
 */
export const getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({ owner: req.user._id });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user projects", error });
  }
};

/**
 * ye use krni hai
 * @desc Verify a project (only auditor)
 * @route PATCH /api/projects/:id/verify
 */
export const verifyProject = async (req, res) => {
  try {
    const { verificationBadge, creditsAvailable, pricePerCredit, co2Stored } =
      req.body;

    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (req.user.role !== "auditor" && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only auditors can verify" });
    }

    project.verified = true;
    project.verificationBadge = verificationBadge;
    project.creditsAvailable = creditsAvailable;
    project.pricePerCredit = pricePerCredit;
    project.co2Stored = co2Stored || project.co2Stored;
    project.verificationDate = new Date();
    project.verifiedBy = req.user._id;

    await project.save();

    res.json({ message: "Project verified successfully", project });
  } catch (error) {
    res.status(500).json({ message: "Error verifying project", error });
  }
};

/**
 * ye use krni hai  (done )
 * @desc Get marketplace projects (only verified)
 * @route GET /api/project/marketplace
 */
export const getMarketplaceProjects = async (req, res) => {
  try {
    let query = { verified: true };
    const projects = await Project.find(query)
    // .populate("owner", "name email");
    res.json(projects);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching marketplace projects", error });
  }
};


/**
 * ye use krni hai  (done )
 * @desc Get marketplace projects (only verified)
 * @route GET /api/project/projectsToVerify
 */
export const getProjectsToVerify = async (req, res) => {
  try {
    let query = { verified: false };
    const projects = await Project.find(query)
    // .populate("owner", "name email");
    res.json(projects);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching marketplace projects", error });
  }
};

/**
 * @desc Update credits after transaction
 * @route PATCH /api/projects/:id/credits
 */
export const updateProjectCredits = async (req, res) => {
  try {
    const { creditsSold } = req.body;

    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    if (creditsSold > project.creditsAvailable) {
      return res.status(400).json({ message: "Not enough credits available" });
    }

    project.creditsAvailable -= creditsSold;
    project.totalValue = project.creditsAvailable * project.pricePerCredit;
    project.priceHistory.push(project.pricePerCredit);

    await project.save();

    res.json({ message: "Credits updated successfully", project });
  } catch (error) {
    res.status(500).json({ message: "Error updating credits", error });
  }
};
