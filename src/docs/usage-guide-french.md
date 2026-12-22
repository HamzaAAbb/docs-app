## Comment acceder au cluster HPC de l'INPT?

### Pour les utilisateurs de MacOS/Linux:

Vous puvez utiliser votre terminal et saisir:

```bash
ssh username@login1.inpt.ac.ma
```

Ou bien

```bash
ssh username@login2.inpt.ac.ma
```

Puis entrer votre nom d'utilisateur et mot de passe.

Ces informations de votre compte HPC vont être données par un administrateur.  
---

### Pour les utilisateurs de Windows:

PS : Cette section va devoir être remplie par plus de détails

Vous aurez besin d'un client SSH.

MobaXterm est recommendé. Vous puvez le télecharger depuis le lien suivant:
[https://mobaxterm.mobatek.net](https://mobaxterm.mobatek.net)


---

### Télécharger MobaXterm :

Choisissez **Home Edition** puis cliquez sur **Download now**.

***Ceci est une image** — une capture d’écran de la page de téléchargement de MobaXterm montrant les options Home Edition (gratuite) et Professional Edition (69 $/49 € par utilisateur).*

---


- Cliquez sur **Session** puis choisissez **SSH**
- Renseignez le champ **Remote Host** avec l’adresse IP ou le nom d’hôte de l’un des nœuds de connexion
- Il vous sera ensuite demandé de saisir votre **nom d’utilisateur** et votre **mot de passe de connexion**

***Ceci est une image** — une capture d’écran de la fenêtre Session Settings de MobaXterm, avec SSH sélectionné et le champ Remote Host visible.*

---

## Petit tour de votre compte



## Répertoire personnel

Une fois connecté, vous vous trouvez dans votre répertoire personnel `/home/$USER`

`pwd` : commande qui affiche le répertoire courant

```bash
[username@login1 ~]$ pwd
/home/username
[username@login1 ~]$
```

- Quota de stockage de 25 Go
- Idéal pour enregistrer vos codes sources, scripts, résultats, etc.
- **N’exécutez jamais vos programmes sur les nœuds de connexion**

---

## Configuration des applications (modules d’environnement)

De nombreux programmes et outils peuvent être utilisés sans avoir à les télécharger à nouveau ni à occuper de l’espace dans le stockage dédié de l’utilisateur

D’abord : accédez à tous les modules d’applications partagés :

```bash
[username@login1 ~]$ module use /app/common/modules
```

Pour lister tous les modules disponibles (compilateurs/logiciels), on utilise la commande module avail :

```bash
[username@login1 ~]$ module avail
------------------------- /app/common/modules -------------------------
advisor/2025.0                dpl/2022.7                  
advisor/latest                dpl/latest                  
anaconda3-2024.10             intel_ipp_intel64/2022.0    
ccl/2021.14.0                 intel_ipp_intel64/latest    
ccl/latest                    intel_ippcp_intel64/2025.0  
compiler-intel-llvm/2025.0.4  intel_ippcp_intel64/latest  
compiler-intel-llvm/latest    mkl/2025.0                  
compiler-rt/2025.0.4          mkl/latest                  
compiler-rt/latest            mpi/2021.14                 
compiler/2025.0.4             mpi/latest                  
compiler/latest               opencv-4.x                  
debugger/2025.0.0             openmpi/4.1.2               
debugger/latest               openmpi/5.0.0               
dev-utilities/2025.0.0        tbb/2022.0                  
dev-utilities/latest          tbb/latest                  
dnnl/3.6.1                    umf/0.9.1                   
dnnl/latest                   umf/latest                  
dpct/2025.0.0                 vtune/2025.0                
dpct/latest                   vtune/latest                

------------------- /usr/share/Modules/modulefiles --------------------
dot  module-git  module-info  modules  null  use.own  

Key:
modulepath  
[username@login1 ~]$ 

```

---

Pour charger un module :

```bash
[username@login1 ~]$ module load <nom du module>
```

Pour lister les modules actuellement chargés :

```bash
[username@login1 ~]$ module list
```

```bash
[username@login1 ~]$ module load anaconda3-2024.10
[username@login1 ~]$ module list
Currently Loaded Modulefiles:
  1) anaconda3-2024.10
```

---

Pour décharger un module précis :

```bash
[username@login1 ~]$ module unload <nom du module>
```

Pour décharger tous les modules chargés :

```bash
[username@login1 ~]$ module purge
```

```bash
[username@login1 ~]$ module purge
[username@login1 ~]$ module list
No Modulefiles Currently Loaded.
```
---

## Environnements virtuels Anaconda

**Étape 1) Connectez-vous à l’un des nœuds de connexion, chargez le module anaconda puis initialisez-le**

```bash
[username@login1 ~]$ module use /app/common/modules/
[username@login1 ~]$ module load anaconda3-2024.10 
[username@login1 ~]$ /app/common/anaconda3-2024.10/bin/conda init
no change     /app/common/anaconda3-2024.10/condabin/conda
no change     /app/common/anaconda3-2024.10/bin/conda
no change     /app/common/anaconda3-2024.10/bin/conda-env
no change     /app/common/anaconda3-2024.10/bin/activate
no change     /app/common/anaconda3-2024.10/bin/deactivate
no change     /app/common/anaconda3-2024.10/etc/profile.d/conda.sh
no change     /app/common/anaconda3-2024.10/etc/fish/conf.d/conda.fish
no change     /app/common/anaconda3-2024.10/shell/condabin/Conda.psm1
no change     /app/common/anaconda3-2024.10/shell/condabin/conda-hook.ps1
no change     /app/common/anaconda3-2024.10/lib/python3.12/site-packages/xontrib/conda.xsh
no change     /app/common/anaconda3-2024.10/etc/profile.d/conda.csh
modified      /home/username/.bashrc

==> For changes to take effect, close and re-open your current shell. <==

[username@login1 ~]$ source .bashrc
(base) [username@login1 ~]$ 
```
À ce stade, conda est initialisé et sera disponible lors des sessions suivantes sans avoir à charger son module à chaque fois

**Étape 2) Créez votre environnement et indiquez la version de Python**

```bash
conda create -n ENV_NAME python=3.x
```

**Étape 3) Activez l’environnement**

```bash
source activate ENV_NAME
```

**Étape 4) Installez les paquets nécessaires à cet environnement (avec conda ou pip)**

```bash
conda install pandas
```

Ou :

```bash
pip install pandas
```

---

## Bonnes pratiques

Les jobs s’exécutent en mode batch : chaque job est soumis à un nœud de calcul et s’y exécute. Si le job échoue, vous devez corriger l’erreur et le soumettre à nouveau.

Avant de soumettre votre job :

- Pour éviter qu’un job échoue à cause d’un paquet manquant pour votre script, **écrivez et lancez un petit script Python pour vérifier que tous les paquets nécessaires sont installés** avant de soumettre votre job.
- Les nœuds de calcul n’ont pas accès à Internet. **Écrivez et lancez un petit script pour télécharger tous les jeux de données et modèles nécessaires** avant de soumettre vos jobs.
- **Vérifiez que, dans vos scripts PBS ou Python, tous les chemins vers les données, les modèles et/ou les autres scripts sont corrects.**


#### N’exécutez AUCUN programme de calcul sur les nœuds de connexion

Les nœuds de connexion servent uniquement à :

- Accéder au cluster et soumettre vos jobs.
- Parcourir, envoyer ou télécharger vos fichiers.
- Créer des environnements anaconda et installer les paquets nécessaires.

---

## Soumettre votre job batch PBS

**Modèle de script PBS pour exécuter un script Python**

```bash
#!/bin/bash
#PBS -N example01
#PBS -l select=1:ncpus=20:ngpus=1
#PBS -q gpu_1d

# Charger les modules nécessaires
module load /app/common/modules/anaconda3-2024.10

# Charger ce module pour les calculs utilisant CUDA ; demandez aux administrateurs les versions disponibles si besoin
module load cuda/12.4

# Activer votre environnement virtuel
source activate ENV_NAME

# Se placer dans le répertoire de travail
cd $PBS_O_WORKDIR

# Lancer votre script Python
python script_name.py
```

---

## Commandes PBS courantes

**Commande pour soumettre votre job PBS**

```bash
qsub <nom du script>
```

**Commande pour afficher les jobs soumis**

```bash
qstat
```

**Commande pour supprimer un job**

```bash
qdel <id du job>
```

---

## Exemple de projet

Tous les fichiers liés à ce projet se trouvent dans le dépôt suivant :
*Le lien vers le dépôt contenant les scripts sera ajouté ici plus tard*

### Configuration de l’environnement

Pour configurer un environnement conda, il faut d’abord déterminer les versions des bibliothèques utilisées. Dans ce projet, nous utilisons principalement TensorFlow. Pour déterminer les versions nécessaires, il faut consulter la documentation officielle afin de trouver les versions compatibles avec les versions locales des pilotes Nvidia ainsi que du CUDA toolkit, à ne pas confondre avec la version de CUDA installée sur les nœuds d’exécution. Dans notre cas, la version du CUDA toolkit installée est 12.4 et la version de CUDA est 13.2 : il faut donc chercher une version compatible avec 12.4 et non avec 13.2. Parmi elles figure TensorFlow 2.21.0, elle-même compatible avec Python 3.11

```bash
(base) [username@login1 ~]$ conda create -n test-project-env python=3.11
```
Nous commençons ensuite à installer les paquets nécessaires

Notez qu’il est recommandé d’installer TensorFlow, ou toute autre bibliothèque qui dépend fortement du matériel sur lequel elle s’exécute, avec `pip` plutôt qu’avec `conda` afin d’éviter d’éventuels problèmes

```bash
(base) [username@login1 ~]$ conda activate test-project-env
(test-project-env) [username@login1 ~]$ pip install tensorflow==2.21.0 nbconvert nvidia-cudnn-cu12
```
Nous continuons en installant d’autres paquets
```bash
(test-project-env) [username@login1 ~]$ conda install kagglehub jupyter
```
### Téléchargement des jeux de données

Cette étape peut se faire de différentes manières selon les besoins de l’utilisateur. Ici, elle a été réalisée avec la bibliothèque Python kagglehub. Le processus est effectué par un script Python qui télécharge les données et crée un fichier contenant le chemin vers le jeu de données pour une utilisation ultérieure. Le script Python est enregistré dans le fichier `download-dataset.py`, disponible dans le dépôt GitHub.

**Notez que ce script doit impérativement être exécuté sur le nœud de connexion et non sur les nœuds d’exécution**

### Vérification des imports

Pour vérifier les imports et la présence de toutes les dépendances, on utilise un script Python qui importe toutes ces dépendances puis affiche celles qui ont réussi et celles qui ont échoué. Cette opération doit être effectuée sur les nœuds d’exécution, car il arrive souvent que certaines bibliothèques dépendent du matériel et échouent à l’import si l’on travaille sur les nœuds de connexion, qui ne disposent pas de GPU Nvidia dédiés et/ou de certaines fonctionnalités présentes sur les processeurs Intel Xeon.

Nous devons donc exécuter le script sur les nœuds d’exécution. Pour cela, il faut écrire un script PBS qui décrit les commandes à exécuter sur le nœud d’exécution. Voici celui utilisé pour cet exemple précis.

```bash
#!/bin/bash

#PBS -N testing
#PBS -l select=1:ncpus=20:ngpus=1
#PBS -q gpu_1d

# Charger les modules nécessaires, ici le module anaconda et le module cuda
module load /app/common/modules/anaconda3-2024.10 
# Pour le nom exact des modules, vérifiez d’abord dans le 
module load cuda/12.4


# Activer votre environnement virtuel
source activate test-project-env 

export LD_LIBRARY_PATH=$CONDA_PREFIX/lib:$LD_LIBRARY_PATH

# Se placer dans le répertoire de travail
cd $PBS_O_WORKDIR
# Lancer votre script Python
python check-imports.py
```

Les premières lignes indiquent à l’ordonnanceur nos besoins pour le job que nous allons soumettre, ainsi qu’un nom pour ce job. Dans notre cas, il s’agit d’un job qui nécessite 20 cœurs CPU et un GPU. Nous indiquons également, avec la ligne `#PBS -q gpu_1d`, que nous souhaitons utiliser la file d’attente réservée aux jobs d’une durée de calcul maximale d’un jour.

Nous chargeons ensuite les modules nécessaires, ici le module anaconda et le module CUDA.

La ligne suivante est parfois nécessaire pour indiquer au nœud d’exécution de chercher les paquets conda dans l’environnement conda activé ; sinon, il risque de chercher ailleurs, ce qui provoque des erreurs.

Enfin, nous nous plaçons dans le répertoire depuis lequel le job a été soumis et exécutons le script. Nous soumettons ensuite le job avec la commande suivante

```bash
(test-project-env) [username@login1 test-project]$ qsub check-imports.pbs 
11193.head1
```

La sortie du job est répartie dans deux fichiers que l’on trouve dans le répertoire courant une fois le job terminé. Ces fichiers sont nommés *JOBNAME*.e*JOBID*, qui contient les journaux d’erreurs, et *JOBNAME*.o*JOBID*, qui contient la sortie produite par les opérations effectuées dans le job.

Dans notre cas, voici la sortie du job de vérification des imports

```bash
(test-project-env) [username@login1 test-project]$ cat testing.o11193 
==================================================
Checking required imports...
==================================================
  [OK]   kagglehub
  [OK]   tensorflow
  [OK]   tensorflow (keras.layers)
  [OK]   tensorflow (keras.models)
  [OK]   tensorflow (keras.applications VGG16)
  [OK]   tensorflow (vgg16 preprocess_input)
==================================================
All imports OK. Environment is ready.
```
### Exécution du job principal

Dans notre cas, au lieu de regrouper toutes les opérations dans un script Python, nous les avons placées dans un notebook Jupyter. Comme il est impossible d’interagir avec les nœuds d’exécution, nous avons utilisé nbconvert pour exécuter le notebook en une seule fois. Pour cela, avant de soumettre le job, il faut s’assurer que toutes les cellules sont correctes et ne provoqueront pas d’erreur, car dans ce cas le job serait interrompu et il faudrait tout recommencer.

La soumission du job principal se fait de la même manière que dans l’exemple précédent de vérification des imports. Voici le script PBS utilisé pour soumettre le job

```bash
(test-project-env) [username@login1 test-project]$ cat main-job.pbs
#!/bin/bash

#PBS -N testing
#PBS -l select=1:ncpus=20:ngpus=1
#PBS -q gpu_1d

# Charger les modules nécessaires, ici le module anaconda et le module cuda
module load /app/common/modules/anaconda3-2024.10 

# Pour le nom exact du CUDA toolkit et les versions disponibles, renseignez-vous auprès de l’administration
module load cuda/12.4

# Activer votre environnement virtuel
source activate test-project-env 

export LD_LIBRARY_PATH=$CONDA_PREFIX/lib:$LD_LIBRARY_PATH

# Se placer dans le répertoire de travail
cd $PBS_O_WORKDIR
# Lancer votre script Python

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

jupyter nbconvert \
    --to notebook \
    --execute main2.ipynb \
    --output outputs/executed_from_main_notebook_${TIMESTAMP}.ipynb \
    --ExecutePreprocessor.timeout=7200 \
    2>&1 | tee logs/run_${TIMESTAMP}.log

echo "Exit code :$?"
```

Une exécution réussie du job crée un notebook Jupyter de sortie horodaté ainsi que des modèles horodatés, placés respectivement dans un répertoire `outputs` et un répertoire `models`

---

*Merci*